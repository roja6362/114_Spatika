const mongoose = require("mongoose");

const schoolSchema = new mongoose.Schema({
  name: String,
  area: String,
  type: String, // Government / Private
  contact: String
});

module.exports = mongoose.model("School", schoolSchema);
