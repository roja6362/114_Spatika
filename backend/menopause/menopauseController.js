const MenopauseLog = require("./menopauseModel");

// ================= DASHBOARD =================
exports.dashboard = (req, res) => {
  res.json({
    module: "Menopause",
    features: [
      "Symptom Tracker",
      "Risk Assessment",
      "Nutrition Guide",
      "Mental Support"
    ]
  });
};

// ================= SAVE SYMPTOMS =================
exports.saveSymptoms = async (req, res) => {
  try {

    const log = await MenopauseLog.create(req.body);

    res.json({
      message: "Symptoms logged successfully 🌸",
      log
    });

  } catch (err) {
    res.status(500).json({ message: "Error saving data" });
  }
};

// ================= RISK ASSESSMENT =================
exports.assessRisk = (req, res) => {

  const {
    hotFlashes,
    nightSweats,
    moodSwings,
    sleepQuality,
    bonePain
  } = req.body;

  let score =
    hotFlashes +
    nightSweats +
    moodSwings +
    (5 - sleepQuality) +
    bonePain;

  let riskLevel = "Low";

  if (score > 15) riskLevel = "High";
  else if (score > 8) riskLevel = "Moderate";

  res.json({
    riskLevel,
    recommendation:
      riskLevel === "High"
        ? "Consult a gynecologist and check bone density."
        : "Maintain healthy diet and regular exercise."
  });
};

// ================= NUTRITION GUIDE =================
exports.getNutrition = (req, res) => {

  res.json({
    advice: `
• Increase calcium intake
• Vitamin D exposure
• Omega-3 rich foods
• Strength training
• Avoid excessive caffeine
`
  });

};

// ================= MENTAL SUPPORT =================
exports.mentalSupport = (req, res) => {

  const { mood } = req.body;

  let message = "Stay active and practice mindfulness.";

  if (mood.toLowerCase().includes("anxious")) {
    message = "Try breathing exercises and talk to someone you trust.";
  }

  if (mood.toLowerCase().includes("sad")) {
    message = "Consider counseling and social engagement.";
  }

  res.json({ message });
};