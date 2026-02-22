const mongoose = require("mongoose");

const periodSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  lastPeriodDate: {
    type: Date,
    required: true
  },
  cycleLength: {
    type: Number,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("StudentPeriod", periodSchema);
