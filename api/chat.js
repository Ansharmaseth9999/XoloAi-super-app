const PROVIDERS = [
  {
    name: "groq",
    keyEnv: "GROQ_API_KEY",
    url: ["https://api.groq", ".com/openai/v1", "/chat/completions"].join(""),
    model: "llama-3.3-70b-versatile"
  },
  {
    name: "gemini",
    keyEnv: "GEMINI_API_KEY",
    url: ["https://generativelanguage.googleapis", ".com/v1beta/openai", "/chat/completions"].join(""),
    model: "gemini-2.5-flash"
  },
  {
    name: "openai",
    keyEnv: "OPENAI_API_KEY",
    url: ["https://api.openai", ".com/v1", "/chat/completions"].join(""),
    model: "gpt-4o-mini"
  }
];

async function verifySupabaseUser(authHeader) {
  const token = String(authHeader || "").replace(/^Bearer\s+/i, "").trim();
  if (!token) return null;
  const supaUrl = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supaUrl || !key) return null;

  const r = await fetch(supaUrl + "/auth/v1/user", {
    headers: {
      Authorization: "Bearer " + token,
      apikey: key
    }
  });
  if (!r.ok) return null;
  return await r.json();
}

async function callProvider(provider, messages) {
  const apiKey = process.env[provider.keyEnv];
  if (!apiKey) throw new Error(provider.keyEnv + " missing");

  const controller = new AbortController();
  const timer = setTimeout(function () { controller.abort(); }, 8000);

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
        max_tokens: 1500,
        temperature: 0.6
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
    const user = await verifySupabaseUser(req.headers.authorization);
    if (!user || !user.id) return res.status(401).json({ error: "Session expired — Logout karke dubara login karein." });

    const messages = Array.isArray(req.body && req.body.messages) ? req.body.messages.slice(-12) : [];
    const errors = [];

    for (const p of PROVIDERS) {
      try {
        const result = await callProvider(p, messages);
        return res.status(200).json({
          reply: result.reply,
          engine: result.engine,
          plan: "trial"
        });
      } catch (err) {
        errors.push(p.name + ": " + err.message);
      }
    }

    return res.status(502).json({ error: "All AI engines failed -> " + errors.join(" | ") });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Server error" });
  }
};
