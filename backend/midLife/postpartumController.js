const Postpartum = require("../models/Postpartum");
const { calculateEPDS } = require("../utils/postpartumEPDS");
const { analyzeDepression } = require("../utils/postpartumHF");
const { calculatePostpartumRisk } = require("../utils/postpartumRisk");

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

    const epdsScore = calculateEPDS(answers);
    const hfScore = await analyzeDepression(journalText);
    const riskLevel = calculatePostpartumRisk(epdsScore, hfScore);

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

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPostpartumLogs = async (req, res) => {
  const logs = await Postpartum.find({ userId: req.params.userId });
  res.json(logs);
};