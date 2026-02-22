exports.calculatePostpartumRisk = (epdsScore, hfScore) => {
  const finalScore = (epdsScore * 0.7) + (hfScore * 30 * 0.3);

  if (finalScore >= 18) return "High";
  if (finalScore >= 10) return "Moderate";
  return "Low";
};