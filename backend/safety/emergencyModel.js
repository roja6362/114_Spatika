const mongoose = require("mongoose");

const emergencySchema = new mongoose.Schema({
  contactName: String,
  contactPhone: String
});

module.exports = mongoose.model("EmergencyContact", emergencySchema);