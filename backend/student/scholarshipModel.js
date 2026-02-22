const mongoose = require("mongoose");

const scholarshipSchema = new mongoose.Schema({
  name: String,
  field: String,
  minMarks: Number,
  incomeLimit: Number,
  state: String,
  gender: String
});

module.exports = mongoose.model("StudentScholarship", scholarshipSchema);
