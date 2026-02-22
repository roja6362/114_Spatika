const path = require("path");
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const connectDB = require("./config/db");
const User = require("./models/User");
const { getLifecycle } = require("./utils/lifecycle");

// ===============================
// Import Module Routes
// ===============================
const postpartumRoutes = require("./postpartum/postpartumRoutes");
const girlRoutes = require("./girlChild/girlRoutes");
const studentRoutes = require("./student/studentRoutes");
const workingRoutes = require("./workingWomen/workingRoutes");
const motherRoutes = require("./motherhood/motherRoutes");
const seniorRoutes = require("./senior/seniorRoutes");
const safetyRoutes = require("./safety/safetyRoutes");
const schemeRoutes = require("./schemes/schemeRoutes"); // NEW
const menopauseRoutes = require("./menopause/menopauseRoutes");
const app = express();

// ===============================
// Database Connection
// ===============================
connectDB();

// ===============================
// Middleware
// ===============================
app.use(cors());
app.use(express.json());

// ===============================
// API Routes
// ===============================
app.use("/api/girl", girlRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/working", workingRoutes);
app.use("/api/motherhood", motherRoutes);
app.use("/api/senior", seniorRoutes);
app.use("/api/safety", safetyRoutes);
app.use("/api/schemes", schemeRoutes); // NEW
app.use("/api/menopause", menopauseRoutes);
app.use("/api/postpartum", postpartumRoutes);
// ===============================
// Root Route
// ===============================


// ===============================
// REGISTER
// ===============================

app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
