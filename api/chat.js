const https = require("https");

function cleanHost(input, fallbackHost) {
  const h = String(input || "")
    .trim()
    .replace(/^https?:\/\//i, "")
    .split("/")[0]
    .toLowerCase();
  if (!h || h === "groq.com") return "https://groq.com";
  if (h === "googleapis.com") return "https://googleapis.com";
  return h || fallbackHost;
}

function postJson(hostname, path, headers, payload) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(payload);
    const req = https.request({
      hostname: cleanHost(hostname),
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
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

module.exports = async function (req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const msgs = (req.body && req.body.messages) || [];
  const errs = [];

  const groqHost = ["api", "groq", "com"].join(".");
  const gemHost = ["generativelanguage", "googleapis", "com"].join(".");

  const g = (process.env.GROQ_API_KEY || "").trim();
  if (g) {
    for (const gm of ["openai/gpt-oss-120b", "openai/gpt-oss-20b"]) {
      try {
        const d = await postJson(
          groqHost,
          "/openai/v1/chat/completions",
          { Authorization: "Bearer " + g },
          { model: gm, messages: msgs }
        );
        return res.status(200).json({ reply: d.choices[0].message.content, plan: "trial" });
      } catch (e1) {
        errs.push("Groq(" + gm + "): " + e1.message);
      }
    }
  }

  const m = (process.env.GEMINI_API_KEY || "").trim();
  if (m) {
    const prompt = msgs.map((x) => x.role + ": " + x.content).join("\n");
    for (const mm of ["gemini-3.5-flash-lite", "gemini-2.5-flash-lite", "gemini-2.5-flash"]) {
      try {
        const d2 = await postJson(
          gemHost,
          "/v1beta/models/" + mm + ":generateContent?key=" + encodeURIComponent(m),
          {},
          { contents: [{ parts: [{ text: prompt }] }] }
        );
        const text = d2.candidates[0].content.parts[0].text;
        return res.status(200).json({ reply: text, plan: "trial" });
      } catch (e2) {
        errs.push("Gemini(" + mm + "): " + e2.message);
      }
    }
  }

  return res.status(502).json({ error: errs.join(" | ") || "Keys missing" });
};
