const https = require("https");

function postRaw(hostname, path, headers, payload) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(payload);
    const req = https.request({
      hostname: hostname,
      path: path,
      method: "POST",
      headers: Object.assign(
        { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(body) },
        headers
      )
    }, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => {
        const buf = Buffer.concat(chunks);
        const ct = String(res.headers["content-type"] || "");
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve({ buffer: buf, contentType: ct });
        } else {
          reject(new Error("HTTP " + res.statusCode + ": " + buf.toString("utf8").slice(0, 180)));
        }
      });
    });
    req.setTimeout(25000, () => req.destroy(new Error("Image timeout")));
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

module.exports = async function (req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const requestText = String((req.body && req.body.prompt) || "").trim().slice(0, 1000);
  const prevPrompt = String((req.body && req.body.previousPrompt) || "").trim().slice(0, 800);
  if (!requestText) return res.status(400).json({ error: "Prompt required" });

  let finalPrompt = prevPrompt
    ? prevPrompt + ". Apply requested modification: " + requestText
    : requestText;

  const gemKey = (process.env.GEMINI_API_KEY || "").trim();
  if (gemKey) {
    try {
      const gemHost = ["generativelanguage", "googleapis", "com"].join(".");
      const sys =
        "Convert the user's Hindi, Hinglish, or English image request into one detailed photorealistic English image prompt (max 45 words). " +
        "If a previous prompt is given, keep the same subject and composition and apply only the requested change. Return ONLY the prompt text.";
      const userText = (prevPrompt ? "Previous prompt: " + prevPrompt + "\n" : "") + "User request: " + requestText;
      const gRes = await postRaw(
        gemHost,
        "/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(gemKey),
        {},
        {
          systemInstruction: { parts: [{ text: sys }] },
          contents: [{ role: "user", parts: [{ text: userText }] }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 160 }
        }
      );
      const d = JSON.parse(gRes.buffer.toString("utf8"));
      const parts = d && d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts;
      const rewritten = Array.isArray(parts) ? parts.map((p) => p.text || "").join("").trim() : "";
      if (rewritten) finalPrompt = rewritten.replace(/["`\n]/g, " ").trim();
    } catch (e) {}
  }

  const errs = [];

  const cfAccount = (process.env.CF_ACCOUNT_ID || "").trim();
  const cfToken = (process.env.CF_API_TOKEN || "").trim();
  if (cfAccount && cfToken) {
    try {
      const cfHost = ["api", "cloudflare", "com"].join(".");
      const cfRes = await postRaw(
        cfHost,
        "/client/v4/accounts/" + encodeURIComponent(cfAccount) + "/ai/run/@cf/black-forest-labs/flux-1-schnell",
        { Authorization: "Bearer " + cfToken },
        { prompt: finalPrompt, num_steps: 4 }
      );
      const cfJson = JSON.parse(cfRes.buffer.toString("utf8"));
      const b64 = cfJson && cfJson.result && cfJson.result.image;
      if (b64) {
        return res.status(200).json({
          imageUrl: "data:image/jpeg;base64," + b64,
          prompt: finalPrompt,
          mode: "cloudflare-flux"
        });
      }
    } catch (e) {
      errs.push("Cloudflare: " + e.message);
    }
  }

  const hfToken = (process.env.HF_TOKEN || "").trim();
  if (hfToken) {
    try {
      const hfHost = ["router", "huggingface", "co"].join(".");
      const hfRes = await postRaw(
        hfHost,
        "/hf-inference/models/black-forest-labs/FLUX.1-schnell",
        { Authorization: "Bearer " + hfToken, Accept: "image/png" },
        { inputs: finalPrompt }
      );
      if (hfRes.contentType.startsWith("image/")) {
        return res.status(200).json({
          imageUrl: "data:" + hfRes.contentType.split(";")[0] + ";base64," + hfRes.buffer.toString("base64"),
          prompt: finalPrompt,
          mode: "huggingface-flux"
        });
      }
    } catch (e) {
      errs.push("HuggingFace: " + e.message);
    }
  }

  const openaiKey = (process.env.OPENAI_API_KEY || "").trim();
  if (openaiKey) {
    try {
      const oaHost = ["api", "openai", "com"].join(".");
      const oaRes = await postRaw(
        oaHost,
        "/v1/images/generations",
        { Authorization: "Bearer " + openaiKey },
        { model: "gpt-image-1", prompt: finalPrompt, size: "1024x1024" }
      );
      const oaJson = JSON.parse(oaRes.buffer.toString("utf8"));
      const item = oaJson && oaJson.data && oaJson.data[0];
      if (item && item.b64_json) {
        return res.status(200).json({
          imageUrl: "data:image/png;base64," + item.b64_json,
          prompt: finalPrompt,
          mode: "openai"
        });
      }
    } catch (e) {
      errs.push("OpenAI: " + e.message);
    }
  }

  return res.status(502).json({
    error: errs.join(" | ") || "Vercel me CF_ACCOUNT_ID + CF_API_TOKEN (ya HF_TOKEN) add karke Redeploy karein."
  });
};
