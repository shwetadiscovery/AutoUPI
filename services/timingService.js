export const getBestTimeRecommendation = (amount = 50000) => {
  const currentRate = 83.42;
  const estimatedFee = 75;
  const estimatedSaving = Math.round((amount / 1000) * 7); // ~350 for 50k
  
  return {
    currentRate,
    targetRate: 84.00,
    estimatedFee,
    recommendedWindow: "Today, 7:00 PM – 9:00 PM",
    estimatedSaving,
    confidence: "Medium",
    explanation: "Based on recent observed exchange-rate movement and market liquidity windows. Rates can change dynamically.",
    timestamp: new Date().toISOString(),
    isMockData: true
  };
};
