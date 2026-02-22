const mongoose = require("mongoose");

const MenopauseSchema = new mongoose.Schema({
  userId: { type: String, required: true },

  age: Number,
  symptoms: [String],
  menqolScore: Number,
  boneRisk: String,

  weight: Number,
  height: Number,
  smoker: Boolean,
  familyHistory: Boolean,

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Menopause", MenopauseSchema);