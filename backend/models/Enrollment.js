const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema({
  childName: String,
  schoolName: String,
  grade: Number,
  year: Number
});

module.exports = mongoose.model("Enrollment", enrollmentSchema);
