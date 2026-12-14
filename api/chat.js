module.exports = async function (req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const msgs = (req.body && req.body.messages) || [];
  const groqKey = (process.env.GROQ_API_KEY || "").trim();
  const gemKey = (process.env.GEMINI_API_KEY || "").trim();

  if (groqKey) {
    const r = await fetch("https://" + "api." + "https://groq.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + groqKey },
      body: JSON.stringify({ model: "llama-3.1-8b-instant", messages: msgs })
    });
    const d = await r.json();
    if (r.ok && d.choices) return res.status(200).json({ reply: d.choices[0].message.content, plan: "trial" });
  }

  if (gemKey) {
    const r2 = await fetch("https://" + "generativelanguage." + "https://googleapis.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + gemKey },
      body: JSON.stringify({ model: "gemini-2.5-flash", messages: msgs })
    });
    const d2 = await r2.json();
    if (r2.ok && d2.choices) return res.status(200).json({ reply: d2.choices[0].message.content, plan: "trial" });
    return res.status(502).json({ error: (d2.error && d2.error.message) || "Gemini error" });
  }

  return res.status(500).json({ error: "Keys missing" });
};
