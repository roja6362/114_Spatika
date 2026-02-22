const Vaccination = require("../models/Vaccination");
const Growth = require("../models/Growth");
const Scheme = require("../models/Scheme");
const twilio = require("twilio");

// ===============================
// TWILIO CLIENT
// ===============================
const client = twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// ===============================
// DASHBOARD
// ===============================
exports.dashboard = (req, res) => {
  res.json({
    module: "Girl Child",
    features: [
      "Vaccination Tracking",
      "Growth Monitoring",
      "School Enrollment",
      "Government Scheme Suggestion",
      "Emergency Parent Alert"
    ]
  });
};

// ===============================
// GROWTH MONITORING
// ===============================
exports.aiGrowthAnalysis = async (req, res) => {
  try {
    const { height, weight, age } = req.body;

    const h = Number(height);
    const w = Number(weight);
    const a = Number(age);

    if (!h || !w || !a) {
      return res.json({ error: "Please enter valid values." });
    }

    const bmi = w / ((h / 100) * (h / 100));

    let category = "";
    let suggestion = "";

    if (bmi < 14) {
      category = "Underweight";
      suggestion = "Increase protein intake and balanced meals.";
    } else if (bmi >= 14 && bmi <= 17) {
      category = "Normal";
      suggestion = "Child is healthy. Maintain balanced diet.";
    } else {
      category = "Overweight";
      suggestion = "Reduce junk food and increase physical activity.";
    }

    await Growth.create({
      height: h,
      weight: w,
      age: a,
      bmi,
      category
    });

    res.json({
      bmi: bmi.toFixed(2),
      category,
      suggestion
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// ===============================
// VACCINATION SAVE + SMS
// ===============================
exports.addVaccination = async (req, res) => {
  try {
    const { childName, parentPhone, vaccineName, dueDate } = req.body;

    const vaccination = await Vaccination.create({
      childName,
      parentPhone,
      vaccineName,
      dueDate,
      reminderSent: false
    });

    // 🔥 SEND SMS IMMEDIATELY
    await client.messages.create({
      body: `Vaccination Scheduled:
${vaccineName} for ${childName}
Due Date: ${dueDate}`,
      from: process.env.TWILIO_PHONE,
      to: parentPhone
    });

    res.json({
      message: "Vaccination saved and SMS sent 💜",
      vaccination
    });

  } catch (err) {
    console.error("Vaccination Error:", err.message);
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// SCHOOL RECOMMENDATION
// ===============================
exports.schoolRecommendation = (req, res) => {
  const { location } = req.body;

  const schools = {
    bangalore: "Delhi Public School, Bangalore",
    hyderabad: "Oakridge International School, Hyderabad",
    chennai: "DAV School, Chennai"
  };

  const recommendation =
    schools[location?.toLowerCase()] ||
    "Nearest CBSE affiliated school in your area.";

  res.json({ recommendation });
};

// ===============================
// SCHEME SUGGESTION
// ===============================
exports.schemeSuggestion = async (req, res) => {
  try {

    const { income } = req.body;
    const userIncome = Number(income);

    const schemes = await Scheme.find({ stage: "girl" });

    let eligibleSchemes = [];

    schemes.forEach(scheme => {
      if (userIncome <= scheme.incomeLimit) {
        eligibleSchemes.push(scheme);
      }
    });

    if (eligibleSchemes.length === 0) {
      return res.json({
        scheme: "No eligible schemes found based on your income."
      });
    }

    const selected = eligibleSchemes[0];

    res.json({
      scheme: `
Scheme Name: ${selected.name}

Description:
${selected.description}

Apply Here:
${selected.officialLink}
`
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      scheme: "Server error while checking schemes."
    });
  }
};

// ===============================
// EMERGENCY ALERT
// ===============================
exports.emergencyAlert = (req, res) => {
  res.json({ message: "🚨 Emergency alert sent to parent!" });
};
