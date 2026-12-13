import { requireUser, supabaseAdmin } from "../lib/auth.js";
import { getPlanConfig } from "../src/pricing.js";

const PROVIDERS = [
  {
    name: "groq",
    keyEnv: "GROQ_API_KEY",
    url: ["https://", "api.", "groq.com", "/openai/v1/chat/completions"].join(""),
    model: "llama-3.3-70b-versatile"
  },
  {
    name: "gemini",
    keyEnv: "GEMINI_API_KEY",
    url: ["https://", "generativelanguage.", "googleapis.com", "/v1beta/openai/chat/completions"].join(""),
    model: "gemini-2.5-flash"
  },
  {
    name: "openai",
    keyEnv: "OPENAI_API_KEY",
    url: ["https://", "api.", "openai.com", "/v1/chat/completions"].join(""),
    model: "gpt-4o-mini"
  }
];

async function callWithTimeout(provider, messages, maxTokens) {
  const apiKey = process.env[provider.keyEnv];
  if (!apiKey) throw new Error(provider.keyEnv + " missing");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);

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
        max_tokens: maxTokens,
        temperature: 0.6
      }),
      signal: controller.signal
    });

    const data = await res.json();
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

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const user = await requireUser(req);
    if (!user) return res.status(401).json({ error: "Login required" });

    const { data: sub } = await supabaseAdmin
      .from("subscriptions")
      .select("plan, status")
      .eq("user_id", user.id)
      .maybeSingle();

    const activePlan = sub && sub.status === "active" ? sub.plan : "trial";
    const plan = getPlanConfig(activePlan);
    const today = new Date().toISOString().slice(0, 10);

    const { data: usage } = await supabaseAdmin
      .from("daily_usage")
      .select("count")
      .eq("user_id", user.id)
      .eq("day", today)
      .maybeSingle();

    const used = (usage && usage.count) || 0;
    if (used >= plan.dailyMessages) {
      return res.status(429).json({ error: "Daily limit reached (" + plan.dailyMessages + "). Upgrade plan." });
    }

    const messages = Array.isArray(req.body && req.body.messages) ? req.body.messages.slice(-12) : [];
    const errors = [];

    for (const p of PROVIDERS) {
      try {
        const result = await callWithTimeout(p, messages, plan.maxTokens);
        await supabaseAdmin
          .from("daily_usage")
          .upsert({ user_id: user.id, day: today, count: used + 1 }, { onConflict: "user_id,day" });

        return res.status(200).json({
          reply: result.reply,
          engine: result.engine,
          plan: activePlan,
          remaining: plan.dailyMessages - used - 1
        });
      } catch (err) {
        errors.push(p.name + ": " + err.message);
      }
    }

    return res.status(502).json({ error: "All AI engines failed -> " + errors.join(" | ") });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Server error" });
  }
}
