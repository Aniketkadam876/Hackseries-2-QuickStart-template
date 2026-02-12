const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");

router.post("/create", async (req, res) => {
  const { total, members } = req.body;

  const expense = new Expense({
    total,
    members
  });

  await expense.save();
  res.json({ message: "Expense Created Successfully" });
});

router.post("/pay/:id", async (req, res) => {
  const expense = await Expense.findById(req.params.id);

  expense.paid += req.body.amount;

  if (expense.paid >= expense.total) {
    expense.completed = true;
  }

  await expense.save();

  res.json({ message: "Payment Updated" });
});

module.exports = router;
