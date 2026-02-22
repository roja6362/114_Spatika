// backend/modules/senior/seniorController.js

exports.dashboard = (req, res) => {
  res.json({
    module: "Senior Citizen",
    features: [
      "Medicine Reminder",
      "Health Risk Checker",
      "Pension Scheme Finder",
      "Emergency Alert",
      "Mental Wellness Support"
    ]
  });
};


// ================= MEDICINE REMINDER =================

exports.medicineReminder = (req, res) => {
  const { medicineName, time } = req.body;

  res.json({
    message: `Reminder set for ${medicineName} at ${time}`
  });
};


// ================= HEALTH RISK CHECK =================

exports.healthCheck = (req, res) => {
  try {
    const { bp, sugar } = req.body;

    let bpStatus = "Normal";
    let sugarStatus = "Normal";

    // BP classification
    if (bp < 90) {
      bpStatus = "Low";
    } else if (bp >= 90 && bp <= 120) {
      bpStatus = "Normal";
    } else if (bp > 120 && bp <= 140) {
      bpStatus = "Elevated";
    } else if (bp > 140) {
      bpStatus = "High";
    }

    // Sugar classification
    if (sugar < 70) {
      sugarStatus = "Low";
    } else if (sugar >= 70 && sugar <= 140) {
      sugarStatus = "Normal";
    } else if (sugar > 140 && sugar <= 200) {
      sugarStatus = "Prediabetic";
    } else if (sugar > 200) {
      sugarStatus = "High";
    }

    res.json({
      bpStatus,
      sugarStatus
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ================= PENSION SCHEME =================

exports.pensionFinder = (req, res) => {
  const { age } = req.body;

  let scheme = "";

  if (age >= 60) {
    scheme = "Eligible for Indira Gandhi National Old Age Pension Scheme";
  } else {
    scheme = "Not eligible for senior pension scheme";
  }

  res.json({ scheme });
};


// ================= EMERGENCY =================

exports.emergency = (req, res) => {
  res.json({
    message: "🚨 Emergency alert sent to guardian!"
  });
};


// ================= MENTAL SUPPORT =================

exports.mentalSupport = (req, res) => {
  const { mood } = req.body;

  res.json({
    message: `Stay strong 💜 Remember you are valued and important.`
  });
};
const Menopause = require("../models/Menopause");
const { calculateMENQOL } = require("../utils/menopauseMENQOL");
const { calculateFRAX } = require("../utils/menopauseFRAX");

exports.logMenopause = async (req, res) => {
  try {
    const {
      userId,
      age,
      symptoms,
      answers,
      weight,
      height,
      smoker,
      familyHistory
    } = req.body;

    const menqolScore = calculateMENQOL(answers);
    const boneRisk = calculateFRAX(age, weight, height, smoker, familyHistory);

    const entry = await Menopause.create({
      userId,
      age,
      symptoms,
      menqolScore,
      boneRisk,
      weight,
      height,
      smoker,
      familyHistory
    });

    res.json({ success: true, entry });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMenopauseLogs = async (req, res) => {
  const logs = await Menopause.find({ userId: req.params.userId });
  res.json(logs);
};

exports.getMenopauseDashboard = async (req, res) => {
  const logs = await Menopause.find({ userId: req.params.userId });

  if (!logs.length) {
    return res.json({ message: "No menopause data available" });
  }

  const totalLogs = logs.length;

  const avgScore =
    logs.reduce((sum, log) => sum + log.menqolScore, 0) / totalLogs;

  const highRiskCount =
    logs.filter(log => log.boneRisk === "High").length;

  res.json({
    totalLogs,
    averageMENQOLScore: avgScore.toFixed(2),
    highBoneRiskCount: highRiskCount,
    latestBoneRisk: logs[logs.length - 1].boneRisk
  });
};
exports.menopauseChat = async (req, res) => {
  const { message } = req.body;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are a menopause health assistant." },
      { role: "user", content: message }
    ]
  });

  res.json({ reply: response.choices[0].message.content });
};