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
        else reject(new Error("HTTP " + res.statusCode + ": " + raw.slice(0, 200)));
      });
    });
    req.setTimeout(30000, () => req.destroy(new Error("Image timeout")));
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

function postMultipart(hostname, path, apiKey, fields, fileField) {
  return new Promise((resolve, reject) => {
    const boundary = "----XoloBoundary" + Date.now().toString(16);
    const parts = [];
    Object.keys(fields).forEach((k) => {
      parts.push(Buffer.from(
        "--" + boundary + "\r\n" +
        'Content-Disposition: form-data; name="' + k + '"\r\n\r\n' +
        fields[k] + "\r\n"
      ));
    });
    if (fileField && fileField.buffer) {
      parts.push(Buffer.from(
        "--" + boundary + "\r\n" +
        'Content-Disposition: form-data; name="image"; filename="' + (fileField.name || "photo.png") + '"\r\n' +
        "Content-Type: " + (fileField.mime || "image/png") + "\r\n\r\n"
      ));
      parts.push(fileField.buffer);
      parts.push(Buffer.from("\r\n"));
    }
    parts.push(Buffer.from("--" + boundary + "--\r\n"));
    const body = Buffer.concat(parts);

    const req = https.request({
      hostname: hostname,
      path: path,
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "multipart/form-data; boundary=" + boundary,
        "Content-Length": body.length
      }
    }, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => {
        const raw = Buffer.concat(chunks).toString("utf8");
        if (res.statusCode >= 200 && res.statusCode < 300) resolve(JSON.parse(raw));
        else reject(new Error("HTTP " + res.statusCode + ": " + raw.slice(0, 200)));
      });
    });
    req.setTimeout(35000, () => req.destroy(new Error("Edit timeout")));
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

  const openaiKey = (process.env.OPENAI_API_KEY || "").trim();
  if (!openaiKey) {
    return res.status(502).json({ error: "OPENAI_API_KEY Vercel par set nahi hai." });
  }

  const oaHost = ["api", "openai", "com"].join(".");
  try {
    let oaJson;
    if (imageDataUrl.startsWith("data:image/")) {
      const match = imageDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
      if (!match) return res.status(400).json({ error: "Invalid image format" });
      const mime = match[1];
      const ext = mime.includes("jpeg") || mime.includes("jpg") ? "jpg" : "png";
      const buf = Buffer.from(match[2], "base64");
      oaJson = await postMultipart(
        oaHost,
        "/v1/images/edits",
        openaiKey,
        { model: "gpt-image-1", prompt: promptText, size: "1024x1024" },
        { buffer: buf, mime: mime, name: "upload." + ext }
      );
    } else {
      oaJson = await postJson(
        oaHost,
        "/v1/images/generations",
        { Authorization: "Bearer " + openaiKey },
        { model: "gpt-image-1", prompt: promptText, size: "1024x1024" }
      );
    }

    const item = oaJson && oaJson.data && oaJson.data[0];
    if (item && item.b64_json) {
      return res.status(200).json({ imageUrl: "data:image/png;base64," + item.b64_json });
    }
    if (item && item.url) {
      return res.status(200).json({ imageUrl: item.url });
    }
    return res.status(502).json({ error: "OpenAI ne empty image bheji." });
  } catch (err) {
    return res.status(502).json({ error: err.message });
  }
};
