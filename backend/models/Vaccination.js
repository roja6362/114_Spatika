const mongoose = require("mongoose");

const vaccinationSchema = new mongoose.Schema({
  childName: String,
  parentPhone: String,
  vaccineName: String,
  dueDate: Date,
  reminderSent: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("Vaccination", vaccinationSchema);
