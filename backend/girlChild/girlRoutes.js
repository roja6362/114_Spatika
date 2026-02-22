const express = require("express");
const router = express.Router();
const girlController = require("./girlController");

// Dashboard
router.get("/dashboard", girlController.dashboard);

// Growth
router.post("/ai-growth", girlController.aiGrowthAnalysis);

// Vaccination
router.post("/vaccination", girlController.addVaccination);

// School
router.post("/school", girlController.schoolRecommendation);

// Scheme
router.post("/scheme", girlController.schemeSuggestion);

// Emergency
router.post("/emergency", girlController.emergencyAlert);

module.exports = router;
