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
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => {
        const raw = Buffer.concat(chunks).toString("utf8");
        if (res.statusCode >= 200 && res.statusCode < 300) resolve(JSON.parse(raw));
        else reject(new Error("HTTP " + res.statusCode + ": " + raw.slice(0, 220)));
      });
    });
    req.setTimeout(30000, () => req.destroy(new Error("Image timeout")));
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

module.exports = async function (req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const promptText = String((req.body && req.body.prompt) || "").trim().slice(0, 1000);
  const imageDataUrl = String((req.body && req.body.imageDataUrl) || "").trim();
  if (!promptText) return res.status(400).json({ error: "Prompt required" });

  const gemKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!gemKey) {
    return res.status(502).json({ error: "GEMINI_API_KEY Vercel par set nahi hai." });
  }

  const parts = [{ text: promptText }];
  if (imageDataUrl.startsWith("data:image/")) {
    const match = imageDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (match) {
      parts.unshift({ inlineData: { mimeType: match[1], data: match[2] } });
    }
  }

  const gemHost = ["generativelanguage", "googleapis", "com"].join(".");
  const errs = [];

  for (const model of ["gemini-2.5-flash-image", "gemini-2.0-flash-exp-image-generation"]) {
    try {
      const gJson = await postJson(
        gemHost,
        "/v1beta/models/" + model + ":generateContent?key=" + encodeURIComponent(gemKey),
        {},
        {
          contents: [{ role: "user", parts: parts }],
          generationConfig: { responseModalities: ["IMAGE", "TEXT"] }
        }
      );
      const resParts = gJson && gJson.candidates && gJson.candidates[0] && gJson.candidates[0].content && gJson.candidates[0].content.parts;
      const imgPart = Array.isArray(resParts) && resParts.find((p) => p.inlineData && p.inlineData.data);
      if (imgPart) {
        const mime = imgPart.inlineData.mimeType || "image/png";
        return res.status(200).json({ imageUrl: "data:" + mime + ";base64," + imgPart.inlineData.data });
      }
      errs.push(model + ": No image returned");
    } catch (e) {
      errs.push(model + ": " + e.message);
    }
  }

  return res.status(502).json({ error: errs.join(" | ") });
};
