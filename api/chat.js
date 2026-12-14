const PROVIDERS = [
  {
    name: "groq",
    keyEnv: "GROQ_API_KEY",
    host: "https://groq.com",
    path: "/openai/v1/chat/completions",
    model: "llama-3.1-8b-instant"
  },
  {
    name: "gemini",
    keyEnv: "GEMINI_API_KEY",
    host: "https://googleapis.com",
    path: "/v1beta/openai/chat/completions",
    model: "gemini-2.5-flash"
  }
];

async function callProvider(p, messages) {
  const apiKey = process.env[p.keyEnv];
  if (!apiKey) throw new Error(p.keyEnv + " missing");

  const fullUrl = "https://" + p.host + p.path;
  const res = await fetch(fullUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + apiKey
    },
    body: JSON.stringify({
      model: p.model,
      messages: messages,
      max_tokens: 2048
    })
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error((data && data.error && data.error.message) || (p.name + " HTTP " + res.status));
  }
  return data.choices[0].message.content;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const incoming = Array.isArray(req.body && req.body.messages) ? req.body.messages.slice(-12) : [];
  const errors = [];

  for (const p of PROVIDERS) {
    try {
      const reply = await callProvider(p, incoming);
      return res.status(200).json({ reply: reply, engine: p.name, plan: "trial" });
    } catch (err) {
      errors.push(p.name + ": " + err.message);
    }
  }

  return res.status(502).json({ error: "Failed -> " + errors.join(" | ") });
};
