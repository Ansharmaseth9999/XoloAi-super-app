import { requireUser } from "../lib/auth.js";
import { getUserPlan, consumeDailyQuota } from "../lib/entitlements.js";

const OPENAI_URL = "https://openai.com";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const user = await requireUser(req);
    if (!user) {
      return res.status(401).json({ error: "Login required" });
    }

    const { messages } = req.body || {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "messages array required" });
    }

    const plan = await getUserPlan(user.id);
    const allowed = await consumeDailyQuota(user.id, plan.dailyLimit);
    if (!allowed) {
      return res.status(429).json({ error: "Daily limit reached" });
    }

    const upstream = await fetch(OPENAI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: Bearer ${process.env.OPENAI_API_KEY}
      },
      body: JSON.stringify({
        model: plan.model,
        messages
      })
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      return res.status(502).json({ error: "AI provider error", details: data });
    }

    return res.status(200).json({
      reply: data.choices?.[0]?.message?.content || "",
      plan: plan.id
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Server error" });
  }
}
