import { getSupabaseAdmin } from "./auth.js";
import { getPlanConfig } from "../src/pricing.js";

export async function getUserPlan(userId) {
  const supabase = getSupabaseAdmin();
  const { data } = await supabase
    .from("subscriptions")
    .select("plan, status")
    .eq("user_id", userId)
    .maybeSingle();

  if (data && data.status === "active") {
    return getPlanConfig(data.plan);
  }
  return getPlanConfig("free");
}

export async function consumeDailyQuota(userId, dailyLimit) {
  const supabase = getSupabaseAdmin();
  const today = new Date().toISOString().slice(0, 10);

  const { data } = await supabase
    .from("daily_usage")
    .select("count")
    .eq("user_id", userId)
    .eq("day", today)
    .maybeSingle();

  const used = data?.count || 0;
  if (used >= dailyLimit) return false;

  await supabase.from("daily_usage").upsert({
    user_id: userId,
    day: today,
    count: used + 1
  });
  return true;
}
