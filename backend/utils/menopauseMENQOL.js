exports.calculateMENQOL = (answers) => {
  if (!Array.isArray(answers)) return 0;
  return answers.reduce((sum, val) => sum + val, 0);
};