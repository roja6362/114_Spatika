const mongoose = require("mongoose");

const schemeSchema = new mongoose.Schema({
  name: String,
  stage: String,        // girl, motherhood, senior, etc.
  incomeLimit: Number,
  description: String,
  officialLink: String
});

module.exports = mongoose.model("Scheme", schemeSchema);
