const express = require("express");
const router = express.Router();
const Fundraiser = require(".../models/Fundraiser");

router.post("/create", async (req, res) => {
  const fundraiser = new Fundraiser(req.body);
  await fundraiser.save();
  res.json({ message: "Fundraiser Created" });
});

router.post("/donate/:id", async (req, res) => {
  const fundraiser = await Fundraiser.findById(req.params.id);

  fundraiser.total += req.body.amount;

  if (fundraiser.total >= fundraiser.goal) {
    fundraiser.completed = true;
  }

  await fundraiser.save();
  res.json({ message: "Donation Successful" });
});

module.exports = router;
