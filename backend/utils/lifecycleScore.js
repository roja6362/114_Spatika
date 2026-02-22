exports.calculateLifecycleScore = (mood, sleep, riskLevel, boneRisk) => {
  let score = 50;

  if (mood) score += mood * 5;
  if (sleep) score += sleep * 2;

  if (riskLevel === "High") score -= 20;
  if (riskLevel === "Moderate") score -= 10;

  if (boneRisk === "High") score -= 15;
  if (boneRisk === "Moderate") score -= 8;

  return Math.max(0, Math.min(score, 100));
};