import crypto from "crypto";
import { getSupabaseAdmin } from "../../lib/auth.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const signature = req.headers["x-razorpay-signature"] || "";
  const bodyText = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET || "")
    .update(bodyText)
    .digest("hex");

  if (!signature || signature !== expected) {
    return res.status(400).json({ error: "Invalid signature" });
  }

  const payload = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  const notes = payload?.payload?.payment?.entity?.notes || {};
  if (payload?.event === "payment.captured" && notes.user_id) {
    const supabase = getSupabaseAdmin();
    await supabase.from("subscriptions").upsert({
      user_id: notes.user_id,
      plan: notes.plan || "pro",
      status: "active"
    });
  }

  return res.status(200).json({ ok: true });
}
