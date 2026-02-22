const mongoose = require("mongoose");

const PostpartumSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  painLevel: Number,
  bleedingLevel: String,
  sleepHours: Number,
  breastfeedingCount: Number,
  moodScore: Number,
  journalText: String,
  epdsScore: Number,
  hfDepressionScore: Number,
  riskLevel: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Postpartum", PostpartumSchema);