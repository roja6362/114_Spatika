const Pregnancy = require("./pregnancyModel");

// ================= DASHBOARD =================
exports.dashboard = (req, res) => {
  res.json({
    module: "Motherhood",
    features: [
      "Pregnancy Week Tracker",
      "Nutrition Guide",
      "Hospital Finder",
      "Emergency Mother Alert"
    ]
  });
};

// ================= CALCULATE WEEK =================
exports.calculateWeek = async (req, res) => {
  try {
    const { lmpDate } = req.body;

    const lmp = new Date(lmpDate);
    const today = new Date();

    const diffTime = today - lmp;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const currentWeek = Math.floor(diffDays / 7);

    let trimester = "";

    if (currentWeek <= 12) trimester = "First Trimester";
    else if (currentWeek <= 27) trimester = "Second Trimester";
    else trimester = "Third Trimester";

    res.json({
      currentWeek,
      trimester
    });

  } catch (err) {
    res.status(500).json({ message: "Calculation error" });
  }
};


// ================= NUTRITION GUIDE =================
exports.nutritionGuide = (req, res) => {
  try {
    const { week } = req.body;

    const w = Number(week);

    let advice = "";

    if (w <= 12) {
      advice = "Focus on folic acid, iron, fruits and avoid processed food.";
    } 
    else if (w <= 27) {
      advice = "Increase protein, calcium and stay hydrated.";
    } 
    else {
      advice = "High iron diet, omega-3, regular doctor visits.";
    }

    res.json({
      advice: advice
    });

  } catch (err) {
    console.error("Nutrition Error:", err);
    res.status(500).json({
      advice: "Error generating advice"
    });
  }
};

// ================= HOSPITAL FINDER =================
exports.findHospital = (req, res) => {
  try {
    const { city } = req.body;

    if (!city) {
      return res.json({
        hospital: "Please enter a city."
      });
    }

    const c = city.toLowerCase();

    let hospital = "";

    if (c.includes("mumbai"))
      hospital = "Cloudnine Hospital – Mumbai";
    else if (c.includes("bangalore"))
      hospital = "Motherhood Hospital – Bangalore";
    else if (c.includes("delhi"))
      hospital = "Apollo Cradle – Delhi";
    else
      hospital = `Top maternity hospital in ${city}`;

    res.json({
      hospital: hospital
    });

  } catch (err) {
    console.error("Hospital Error:", err);
    res.status(500).json({
      hospital: "Error finding hospital"
    });
  }
};
const Postpartum = require("../models/Postpartum");
const axios = require("axios");
const { sendSMS } = require("../utils/twilioService");

exports.logPostpartum = async (req, res) => {
  try {
    const {
      userId,
      answers,
      journalText,
      painLevel,
      bleedingLevel,
      sleepHours,
      breastfeedingCount,
      moodScore
    } = req.body;

    // EPDS
    const epdsScore = answers.reduce((sum, val) => sum + val, 0);

    // HuggingFace
    let hfScore = 0;
    try {
      const response = await axios.post(
        "https://api-inference.huggingface.co/models/j-hartmann/emotion-english-distilroberta-base",
        { inputs: journalText },
        {
          headers: {
            Authorization: `Bearer ${process.env.HF_API_KEY}`,
          },
        }
      );

      const emotions = response.data[0];
      const sadness = emotions.find(e => e.label === "sadness");
      hfScore = sadness ? sadness.score : 0;
    } catch (err) {
      hfScore = 0;
    }

    const finalScore = (epdsScore * 0.7) + (hfScore * 30 * 0.3);

    let riskLevel = "Low";
    if (finalScore >= 18) riskLevel = "High";
    else if (finalScore >= 10) riskLevel = "Moderate";
    if (riskLevel === "High" && phoneNumber) {
      await sendSMS(
        phoneNumber,
        "You are not alone. Please consider consulting a healthcare provider."
    );
  }

    const entry = await Postpartum.create({
      userId,
      painLevel,
      bleedingLevel,
      sleepHours,
      breastfeedingCount,
      moodScore,
      journalText,
      epdsScore,
      hfDepressionScore: hfScore,
      riskLevel
    });

    res.json({ success: true, riskLevel, entry });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getPostpartumLogs = async (req, res) => {
  const logs = await Postpartum.find({ userId: req.params.userId });
  res.json(logs);
};
exports.getPostpartumDashboard = async (req, res) => {
  try {
    const logs = await Postpartum.find({ userId: req.params.userId });

    if (logs.length === 0) {
      return res.json({ message: "No data available" });
    }

    const totalLogs = logs.length;

    const avgMood =
      logs.reduce((sum, log) => sum + log.moodScore, 0) / totalLogs;

    const avgSleep =
      logs.reduce((sum, log) => sum + log.sleepHours, 0) / totalLogs;

    const highRiskCount = logs.filter(l => l.riskLevel === "High").length;

    res.json({
      totalLogs,
      averageMood: avgMood.toFixed(2),
      averageSleep: avgSleep.toFixed(2),
      highRiskCount,
      latestRisk: logs[logs.length - 1].riskLevel
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.getPostpartumEducation = (req, res) => {
  res.json({
    topics: [
      {
        title: "Postpartum Recovery",
        content: "Rest well, avoid heavy lifting, monitor bleeding."
      },
      {
        title: "Breastfeeding Tips",
        content: "Ensure proper latch and stay hydrated."
      },
      {
        title: "Mental Health Warning Signs",
        content: "Seek help if feeling hopeless or disconnected."
      }
    ]
  });
};
exports.motherhoodChat = async (req, res) => {
  const { message } = req.body;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are a postpartum health assistant. Provide safe advice." },
      { role: "user", content: message }
    ]
  });

  res.json({ reply: response.choices[0].message.content });
};
const { generateVideoToken } = require("../utils/videoService");

exports.getDoctorCallToken = (req, res) => {
  const token = generateVideoToken(req.body.userId, "motherhood-room");
  res.json({ token });
};
exports.sendWeeklyReminder = async (req, res) => {
  try {
    const { phoneNumber } = req.body;

    await sendSMS(
      phoneNumber,
      "Reminder: Please log your postpartum health today 💜"
    );

    res.json({ success: true });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const { calculateLifecycleScore } = require("../utils/lifecycleScore");
const Menopause = require("../models/Menopause");

exports.getLifecycleScore = async (req, res) => {
  try {
    const userId = req.params.userId;

    const postpartum = await Postpartum.find({ userId }).sort({ createdAt: -1 });
    const menopause = await Menopause.find({ userId }).sort({ createdAt: -1 });

    const latestPostpartum = postpartum[0];
    const latestMenopause = menopause[0];

    const score = calculateLifecycleScore(
      latestPostpartum?.moodScore,
      latestPostpartum?.sleepHours,
      latestPostpartum?.riskLevel,
      latestMenopause?.boneRisk
    );

    res.json({ lifecycleScore: score });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};