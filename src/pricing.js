export const PLANS = {
  trial: {
    id: "trial",
    name: "Free Trial (30 Days)",
    durationMonths: 1,
    bonusMonths: 0,
    usdPrice: 0,
    inrPrice: 0,
    dailyMessages: 20,
    maxTokens: 1200
  },
  basic: {
    id: "basic",
    name: "Basic · 1 Month",
    durationMonths: 1,
    bonusMonths: 0,
    usdPrice: 199,
    inrPrice: 16900,
    dailyMessages: 400,
    maxTokens: 2500
  },
  pro: {
    id: "pro",
    name: "Pro · 6 Months (+1 Month Free)",
    durationMonths: 6,
    bonusMonths: 1,
    usdPrice: 499,
    inrPrice: 42500,
    dailyMessages: 1000,
    maxTokens: 4000
  },
  yearly: {
    id: "yearly",
    name: "Annual · 1 Year",
    durationMonths: 12,
    bonusMonths: 0,
    usdPrice: 999,
    inrPrice: 84900,
    dailyMessages: 2500,
    maxTokens: 4000
  }
};

export function getPlanConfig(planId) {
  return PLANS[planId] || PLANS.trial;
}
