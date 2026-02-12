const mongoose = require("mongoose");

const FundraiserSchema = new mongoose.Schema({
  goal: Number,
  deadline: Date,
  total: { type: Number, default: 0 },
  creator: String,
  completed: { type: Boolean, default: false }
});

module.exports = mongoose.model("Fundraiser", FundraiserSchema);
