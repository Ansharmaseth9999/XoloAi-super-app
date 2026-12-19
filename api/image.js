const https = require("https");

function postJson(hostname, path, headers, payload) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(payload);
    const req = https.request({
      hostname: hostname,
      path: path,
      method: "POST",
      headers: Object.assign({ "Content-Type": "application/json", "Content-Length": Buffer.byteLength(body) }, headers)
    }, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => {
        const raw = Buffer.concat(chunks).toString("utf8");
        if (res.statusCode >= 200 && res.statusCode < 300) resolve(JSON.parse(raw));
        else reject(new Error("HTTP " + res.statusCode));
      });
    });
    req.setTimeout(15000, () => req.destroy(new Error("Timeout")));
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

module.exports = async function (req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const rawPrompt = String((req.body && req.body.prompt) || "").trim().slice(0, 600);
  if (!rawPrompt) return res.status(400).json({ error: "Prompt required" });

  let engPrompt = rawPrompt;
  const gemKey = (process.env.GEMINI_API_KEY || "").trim();
  if (gemKey) {
    try {
      const gemHost = ["generativelanguage", "googleapis", "com"].join(".");
      const g = await postJson(
        gemHost,
        "/v1beta/models/gemini-2.5-flash-lite:generateContent?key=" + encodeURIComponent(gemKey),
        {},
        {
          systemInstruction: { parts: [{ text: "Rewrite into one vivid 25-word English image prompt. Output ONLY the prompt." }] },
          contents: [{ role: "user", parts: [{ text: rawPrompt }] }]
        }
      );
      const t = g && g.candidates && g.candidates[0] && g.candidates[0].content && g.candidates[0].content.parts && g.candidates[0].content.parts[0].text;
      if (t) engPrompt = t.replace(/["`\n]/g, " ").trim();
    } catch (e) {}
  }

  const seed = Math.floor(Math.random() * 999999);
  const pollHost = ["image", "pollinations", "ai"].join(".");
  const url = "https://" + pollHost + "/prompt/" + encodeURIComponent(engPrompt) + "?width=768&height=768&nologo=true&seed=" + seed;

  return res.status(200).json({ imageUrl: url });
};
