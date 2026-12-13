import { requireUser } from "../lib/auth.js";
import { PLANS } from "../src/pricing.js";

const RAZORPAY_ORDERS_URL = "https://razorpay.com";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const user = await requireUser(req);
  if (!user) return res.status(401).json({ error: "Login required" });

  const requested = req.body?.planId || "basic";
  const plan = PLANS[requested] && requested !== "trial" ? PLANS[requested] : PLANS.basic;

  const auth = Buffer.from(
    ${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}
  ).toString("base64");

  const r = await fetch(RAZORPAY_ORDERS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: Basic ${auth}
    },
    body: JSON.stringify({
      amount: plan.inrPrice * 100,
      currency: "INR",
      receipt: xolo_${plan.id}_${Date.now()},
      notes: {
        user_id: user.id,
        plan: plan.id,
        total_months: String(plan.durationMonths + plan.bonusMonths)
      }
    })
  });

  const order = await r.json();
  if (!r.ok) return res.status(502).json({ error: "Razorpay order failed", details: order });
  return res.status(200).json({ order, plan, keyId: process.env.RAZORPAY_KEY_ID });
}
