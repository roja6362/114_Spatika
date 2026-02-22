const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  company: String,
  role: String,
  location: String,
  femaleFriendly: Boolean
});

module.exports = mongoose.model("Job", jobSchema);
