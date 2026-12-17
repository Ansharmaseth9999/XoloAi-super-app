const https = require("https");

function postJson(hostname, path, headers, payload) {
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
      let raw = "";
      res.on("data", (c) => { raw += c; });
      res.on("end", () => {
        try {
          const d = JSON.parse(raw);
          if (res.statusCode >= 200 && res.statusCode < 300) resolve(d);
          else reject(new Error((d.error && d.error.message) || ("HTTP " + res.statusCode)));
        } catch (e) {
          reject(new Error("HTTP " + res.statusCode));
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
  const hasPhoto = Boolean(req.body && req.body.hasPhoto);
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
      const d = await postJson(
        gemHost,
        "/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(gemKey),
        {},
        {
          systemInstruction: { parts: [{ text: sys }] },
          contents: [{ role: "user", parts: [{ text: userText }] }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 160 }
        }
      );
      const parts = d && d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts;
      const rewritten = Array.isArray(parts) ? parts.map((p) => p.text || "").join("").trim() : "";
      if (rewritten) finalPrompt = rewritten.replace(/["`\n]/g, " ").trim();
    } catch (e) {}
  }

  const openaiKey = (process.env.OPENAI_API_KEY || "").trim();
  if (openaiKey) {
    try {
      const oaHost = ["api", "openai", "com"].join(".");
      const imgRes = await postJson(
        oaHost,
        "/v1/images/generations",
        { Authorization: "Bearer " + openaiKey },
        { model: "gpt-image-1", prompt: finalPrompt, size: "1024x1024" }
      );
      const item = imgRes && imgRes.data && imgRes.data[0];
      if (item && item.b64_json) {
        return res.status(200).json({
          imageUrl: "data:image/png;base64," + item.b64_json,
          prompt: finalPrompt,
          mode: "openai"
        });
      }
      if (item && item.url) {
        return res.status(200).json({ imageUrl: item.url, prompt: finalPrompt, mode: "openai" });
      }
    } catch (e) {}
  }

  const seed = Math.floor(Math.random() * 999999);
  const pollHost = ["image", "pollinations", "ai"].join(".");
  const fallbackUrl =
    "https://" + pollHost + "/prompt/" + encodeURIComponent(finalPrompt) +
    "?width=1024&height=1024&model=flux&nologo=true&seed=" + seed;

  return res.status(200).json({
    imageUrl: fallbackUrl,
    prompt: finalPrompt,
    mode: "flux-fallback",
    note: hasPhoto
      ? "Uploaded selfie ka exact face lock karne ke liye server par multimodal image-edit API key zaroori hai; abhi prompt-based draft bana hai."
      : ""
  });
};
