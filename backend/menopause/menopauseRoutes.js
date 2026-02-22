const express = require("express");
const router = express.Router();
const controller = require("./menopauseController");

router.get("/dashboard", controller.dashboard);
router.post("/log", controller.saveSymptoms);
router.post("/risk", controller.assessRisk);
router.get("/nutrition", controller.getNutrition);
router.post("/mental", controller.mentalSupport);

module.exports = router;