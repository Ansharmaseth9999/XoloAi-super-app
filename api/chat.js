async function callProvider(name, keyEnv, hostName, pathName, model, messages) {
  const apiKey = (process.env[keyEnv] || "").trim();
  if (!apiKey) throw new Error(keyEnv + " missing");

  const u = new URL("https://example.com");
  u.hostname = hostName;
  u.pathname = pathName;

  const res = await fetch(u.toString(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + apiKey
    },
    body: JSON.stringify({
      model: model,
      messages: messages,
      max_tokens: 2048
    })
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error((data && data.error && data.error.message) || (name + " HTTP " + res.status));
  }
  return data.choices[0].message.content;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const incoming = Array.isArray(req.body && req.body.messages) ? req.body.messages.slice(-12) : [];
  const errors = [];

  try {
    const r1 = await callProvider("groq", "GROQ_API_KEY", "https://groq.com", "/openai/v1/chat/completions", "llama-3.1-8b-instant", incoming);
    return res.status(200).json({ reply: r1, engine: "groq", plan: "trial" });
  } catch (e1) {
    errors.push("groq: " + e1.message);
  }

  try {
    const r2 = await callProvider("gemini", "GEMINI_API_KEY", "https://googleapis.com", "/v1beta/openai/chat/completions", "gemini-2.5-flash", incoming);
    return res.status(200).json({ reply: r2, engine: "gemini", plan: "trial" });
  } catch (e2) {
    errors.push("gemini: " + e2.message);
  }

  return res.status(502).json({ error: "Failed -> " + errors.join(" | ") });
};
