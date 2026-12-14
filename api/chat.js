const https = require("https");

function postJson(hostname, path, apiKey, payload) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(payload);
    const req = https.request({
      hostname: hostname,
      path: path,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + apiKey,
        "Content-Length": Buffer.byteLength(body)
      }
    }, (res) => {
      let raw = "";
      res.on("data", (c) => { raw += c; });
      res.on("end", () => {
        try {
          const d = JSON.parse(raw);
          if (res.statusCode >= 200 && res.statusCode < 300 && d.choices) resolve(d.choices[0].message.content);
          else reject(new Error((d.error && d.error.message) || ("HTTP " + res.statusCode)));
        } catch (e) { reject(new Error("Bad response")); }
      });
    });
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

module.exports = async function (req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const msgs = (req.body && req.body.messages) || [];
  try {
    const g = (process.env.GROQ_API_KEY || "").trim();
    if (g) return res.status(200).json({ reply: await postJson("api.groq.com", "/openai/v1/chat/completions", g, { model: "llama-3.1-8b-instant", messages: msgs }), plan: "trial" });
  } catch (e1) {}
  try {
    const m = (process.env.GEMINI_API_KEY || "").trim();
    if (m) return res.status(200).json({ reply: await postJson("generativelanguage.googleapis.com", "/v1beta/openai/chat/completions", m, { model: "gemini-2.5-flash", messages: msgs }), plan: "trial" });
  } catch (e2) { return res.status(502).json({ error: e2.message }); }
  return res.status(500).json({ error: "Check API keys" });
};
