const mongoose = require("mongoose");

const menopauseSchema = new mongoose.Schema({
  userId: String,
  age: Number,
  hotFlashes: Number,
  nightSweats: Number,
  moodSwings: Number,
  sleepQuality: Number,
  bonePain: Number,
  irregularPeriods: Boolean,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("MenopauseLog", menopauseSchema);