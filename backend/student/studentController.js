const Period = require("./periodModel");
const Scholarship = require("./scholarshipModel");
const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

exports.dashboard = (req, res) => {
  res.json({
    module: "Student",
    features: [
      "Period Tracker",
      "Scholarship Finder",
      "AI Career Guidance"
    ]
  });
};

// ================= PERIOD SAVE =================

exports.savePeriod = async (req, res) => {
  try {
    const { lastPeriodDate, cycleLength } = req.body;

    const period = await Period.create({
      userId: req.user.id,
      lastPeriodDate,
      cycleLength
    });

    res.json({ message: "Saved successfully 💜", period });

  } catch (err) {
    res.status(500).json({ message: "Error saving period" });
  }
};

// ================= PERIOD PREDICT =================

exports.predictPeriod = async (req, res) => {
  try {
    const { lastPeriodDate, cycleLength } = req.body;

    const nextDate = new Date(lastPeriodDate);
    nextDate.setDate(nextDate.getDate() + Number(cycleLength));

    res.json({
      nextPeriodDate: nextDate.toDateString()
    });

  } catch (err) {
    res.status(500).json({ message: "Prediction error" });
  }
};

// ================= SCHOLARSHIP =================

exports.findScholarship = async (req, res) => {
  try {
    const { field, marks, income, state } = req.body;

    const scholarships = await Scholarship.find({
      field: { $in: [field, "any"] },
      minMarks: { $lte: marks },
      incomeLimit: { $gte: income },
      state: { $in: [state, "all"] }
    });

    res.json({ scholarships });

  } catch (err) {
    res.status(500).json({ message: "Scholarship error" });
  }
};

// ================= AI CHAT =================

exports.chatBot = async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a career guidance expert for young women in India." },
        { role: "user", content: message }
      ]
    });

    res.json({
      reply: completion.choices[0].message.content
    });

  } catch (err) {
    res.status(500).json({ message: "AI error" });
  }
};
