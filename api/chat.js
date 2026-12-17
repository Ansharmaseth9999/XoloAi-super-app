const https = require("https");

const ipHits = new Map();
function allowIp(req) {
  const ip = String(req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim();
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + 60000 });
    return true;
  }
  if (entry.count >= 20) return false;
  entry.count += 1;
  return true;
}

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
    req.setTimeout(20000, () => {
      req.destroy(new Error("Upstream timeout"));
    });
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

module.exports = async function (req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!allowIp(req)) return res.status(429).json({ error: "Rate limit exceeded. Try again in 1 minute." });

  const rawMsgs = Array.isArray(req.body && req.body.messages) ? req.body.messages.slice(-12) : [];
  const cleanMsgs = rawMsgs
    .map((m) => ({
      role: m && m.role === "assistant" ? "assistant" : (m && m.role === "system" ? "system" : "user"),
      content: String((m && m.content) || "").trim().slice(0, 4000)
    }))
    .filter((m) => m.content.length > 0);

  if (!cleanMsgs.length) return res.status(400).json({ error: "Empty message" });

  const sysText = cleanMsgs.filter((m) => m.role === "system").map((m) => m.content).join("\n");
  const convo = cleanMsgs.filter((m) => m.role !== "system");
  if (!convo.length) return res.status(400).json({ error: "No user prompt provided" });

  const errs = [];
  const groqHost = ["api", "groq", "com"].join(".");
  const gemHost = ["generativelanguage", "googleapis", "com"].join(".");

  const gemKey = (process.env.GEMINI_API_KEY || "").trim();
  if (gemKey) {
    const gemPayload = {
      contents: convo.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }]
      })),
      generationConfig: { temperature: 0.4, maxOutputTokens: 2048 }
    };
    if (sysText) {
      gemPayload.systemInstruction = { parts: [{ text: sysText }] };
    }
    for (const mm of ["gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-3.5-flash-lite"]) {
      try {
        const d2 = await postJson(
          gemHost,
          "/v1beta/models/" + mm + ":generateContent?key=" + encodeURIComponent(gemKey),
          {},
          gemPayload
        );
        const parts = d2 && d2.candidates && d2.candidates[0] && d2.candidates[0].content && d2.candidates[0].content.parts;
        const text = Array.isArray(parts) ? parts.map((p) => p.text || "").join("").trim() : "";
        if (text) return res.status(200).json({ reply: text });
      } catch (e2) {
        errs.push("Gemini(" + mm + "): " + e2.message);
      }
    }
  }

  const groqKey = (process.env.GROQ_API_KEY || "").trim();
  if (groqKey) {
    const groqMsgs = sysText ? [{ role: "system", content: sysText }, ...convo] : convo;
    for (const gm of ["openai/gpt-oss-120b", "openai/gpt-oss-20b"]) {
      try {
        const d = await postJson(
          groqHost,
          "/openai/v1/chat/completions",
          { Authorization: "Bearer " + groqKey },
          { model: gm, messages: groqMsgs, temperature: 0.4 }
        );
        const text = d && d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content;
        if (text) return res.status(200).json({ reply: text.trim() });
      } catch (e1) {
        errs.push("Groq(" + gm + "): " + e1.message);
      }
    }
  }

  return res.status(502).json({ error: errs.join(" | ") || "API keys missing on server" });
};
