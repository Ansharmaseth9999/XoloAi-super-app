export const PLANS = {
  free: {
    id: "free",
    dailyLimit: 15,
    model: "gpt-4o-mini"
  },
  pro: {
    id: "pro",
    dailyLimit: 300,
    model: "gpt-4o-mini",
    inrMonthly: 499,
    usdMonthly: 9
  }
};

export function getPlanConfig(planId) {
  return PLANS[planId] || PLANS.free;
}
