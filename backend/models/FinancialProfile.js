const mongoose = require("mongoose");

const financialSchema = new mongoose.Schema({
  userId: String,
  salary: Number,
  monthlyExpense: Number,
  savingsGoal: Number
});

module.exports = mongoose.model("FinancialProfile", financialSchema);
