const PROVIDERS = [
  {
    name: "groq-fast",
    keyEnv: "GROQ_API_KEY",
    url: ["https://", "api.", "groq", ".com/openai/v1/chat/completions"].join(""),
    model: "llama-3.1-8b-instant"
  },
  {
    name: "groq-pro",
    keyEnv: "GROQ_API_KEY",
    url: ["https://", "api.", "groq", ".com/openai/v1/chat/completions"].join(""),
    model: "openai/gpt-oss-120b"
  },
  {
    name: "gemini",
    keyEnv: "GEMINI_API_KEY",
    url: ["https://", "generativelanguage.", "googleapis", ".com/v1beta/openai/chat/completions"].join(""),
    model: "gemini-2.5-flash"
  }
];

async function callProvider(provider, messages) {
  const apiKey = process.env[provider.keyEnv];
  if (!apiKey) throw new Error(provider.keyEnv + " missing");

  const controller = new AbortController();
  const timer = setTimeout(function () { controller.abort(); }, 12000);

  try {
    const res = await fetch(provider.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + apiKey
      },
      body: JSON.stringify({
        model: provider.model,
        messages: messages,
        max_tokens: 2048,
        temperature: 0.5
      }),
      signal: controller.signal
    });

    const text = await res.text();
    let data = {};
    try { data = JSON.parse(text); } catch (e) {}

    if (!res.ok) {
      const msg = (data && data.error && data.error.message) || (provider.name + " HTTP " + res.status);
      throw new Error(msg);
    }

    const reply = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    if (!reply) throw new Error(provider.name + " empty reply");
    return { reply: reply, engine: provider.name };
  } finally {
    clearTimeout(timer);
  }
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const incoming = Array.isArray(req.body && req.body.messages) ? req.body.messages.slice(-12) : [];
    const errors = [];

    for (const p of PROVIDERS) {
      try {
        const result = await callProvider(p, incoming);
        return res.status(200).json({
          reply: result.reply,
          engine: result.engine,
          plan: "trial"
        });
      } catch (err) {
        errors.push(p.name + ": " + err.message);
      }
    }

    return res.status(502).json({ error: "AI error -> " + errors.join(" | ") });
  } catch (e) {
    return res.status(500).json({ error: e.message || "Server crash" });
  }
};
