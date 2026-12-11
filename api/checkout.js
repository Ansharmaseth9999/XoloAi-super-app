import { requireUser } from "../lib/auth.js";
import { getPlanConfig } from "../src/pricing.js";

const RAZORPAY_ORDERS_URL = "https://razorpay.com";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const user = await requireUser(req);
  if (!user) {
    return res.status(401).json({ error: "Login required" });
  }

  const plan = getPlanConfig("pro");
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
      amount: plan.inrMonthly * 100,
      currency: "INR",
      receipt: xolo_${user.id.slice(0, 8)}_${Date.now()},
      notes: { user_id: user.id, plan: plan.id }
    })
  });

  const order = await r.json();
  if (!r.ok) {
    return res.status(502).json({ error: "Razorpay order failed", details: order });
  }
  return res.status(200).json({ order, keyId: process.env.RAZORPAY_KEY_ID });
}
