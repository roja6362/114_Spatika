const mongoose = require("mongoose");

const careerSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true
  },
  interestField: {
    type: String,
    required: true
  },
  suggestedPath: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Career", careerSchema);
