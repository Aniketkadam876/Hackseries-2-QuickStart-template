const mongoose = require("mongoose");

const ExpenseSchema = new mongoose.Schema({
  total: Number,
  members: [String],
  paid: { type: Number, default: 0 },
  completed: { type: Boolean, default: false }
});

module.exports = mongoose.model("Expense", ExpenseSchema);
