function getLifecycle(age) {
  if (age <= 12) return "Girl Child";
  if (age <= 22) return "Student";
  if (age <= 35) return "Working Professional";
  if (age <= 60) return "Mid-Life";
  return "Senior";
}

module.exports = { getLifecycle };
