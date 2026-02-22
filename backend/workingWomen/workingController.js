// ================= DASHBOARD =================
exports.dashboard = (req, res) => {
  res.json({
    module: "Working Professional Women",
    features: [
      "Salary Predictor",
      "Career Growth Plan",
      "Workplace Rights Guide",
      "Financial Planning",
      "Stress & Burnout Support"
    ]
  });
};

// ================= SALARY PREDICTION =================
exports.salaryPredictor = (req, res) => {
  const { experience, education } = req.body;

  let base = 300000;

  if (education === "bachelors") base += 200000;
  if (education === "masters") base += 400000;
  if (education === "phd") base += 600000;

  const predictedSalary = base + (experience * 50000);

  res.json({
    predictedSalary: `₹ ${predictedSalary.toLocaleString()} per year`
  });
};

// ================= CAREER GROWTH =================
exports.careerGrowth = (req, res) => {
  const { field } = req.body;

  res.json({
    roadmap: `To grow in ${field}, focus on certifications, networking, leadership skills and continuous upskilling.`
  });
};

// ================= WORKPLACE RIGHTS =================
exports.workplaceRights = (req, res) => {
  res.json({
    rights: [
      "Equal Pay for Equal Work",
      "Maternity Leave Rights",
      "Protection Against Harassment (POSH Act)",
      "Safe Working Environment"
    ]
  });
};

// ================= FINANCIAL PLANNING =================
exports.financialPlanning = (req, res) => {
  const { income } = req.body;

  const savings = income * 0.2;
  const investment = income * 0.3;

  res.json({
    advice: `Save ₹${savings} monthly and invest ₹${investment} in diversified assets.`
  });
};

// ================= STRESS SUPPORT =================
exports.stressSupport = (req, res) => {
  res.json({
    message: "Take breaks, practice mindfulness, maintain work-life balance and seek support when needed 💜"
  });
};
