exports.calculateFRAX = (age, weight, height, smoker, familyHistory) => {
  let risk = 0;

  if (age > 50) risk += 10;
  if (smoker) risk += 10;
  if (familyHistory) risk += 15;

  const bmi = weight / ((height / 100) ** 2);
  if (bmi < 18.5) risk += 10;

  if (risk >= 25) return "High";
  if (risk >= 15) return "Moderate";
  return "Low";
};