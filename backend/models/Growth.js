const mongoose = require("mongoose");

const growthSchema = new mongoose.Schema({
  height: Number,
  weight: Number,
  age: Number,
  bmi: Number,
  percentile: String,
  recordedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Growth", growthSchema);
