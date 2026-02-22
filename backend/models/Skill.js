const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true
  },
  skillName: {
    type: String,
    required: true
  },
  level: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Skill", skillSchema);
