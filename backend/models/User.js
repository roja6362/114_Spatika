const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  lifecycleScore: { type: Number, default: 50 }
});

module.exports = mongoose.model("User", userSchema);