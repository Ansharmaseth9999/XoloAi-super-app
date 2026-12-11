import crypto from "crypto";
import { getSupabaseAdmin } from "../../lib/auth.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const header = req.headers["paddle-signature"] || "";
  const parts = Object.fromEntries(header.split(";").map((p) => p.split("=")));
  const raw = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
  const expected = crypto
    .createHmac("sha256", process.env.PADDLE_WEBHOOK_SECRET || "")
    .update(${parts.ts || ""}:${raw})
    .digest("hex");

  if (!parts.h1 || parts.h1 !== expected) {
    return res.status(400).json({ error: "Invalid signature" });
  }

  const payload = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  const userId = payload?.data?.custom_data?.user_id;
  if (payload?.event_type === "subscription.activated" && userId) {
    const supabase = getSupabaseAdmin();
    await supabase.from("subscriptions").upsert({
      user_id: userId,
      plan: "pro",
      status: "active"
    });
  }

  return res.status(200).json({ ok: true });
}
