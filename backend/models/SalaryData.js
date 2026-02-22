const mongoose = require("mongoose");

const salarySchema = new mongoose.Schema({
  role: String,
  experience: Number,
  averageSalary: Number
});

module.exports = mongoose.model("Salary", salarySchema);
