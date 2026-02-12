const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const expenseRoutes = require("./routes/expense");
const fundraiserRoutes = require("./routes/fundraiser");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/campusai");

app.use("/api/expense", expenseRoutes);
app.use("/api/fundraiser", fundraiserRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
