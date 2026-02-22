const router = require("express").Router();
const ctrl = require("./seniorController");

router.get("/dashboard", ctrl.dashboard);

router.post("/medicine", ctrl.medicineReminder);
router.post("/health-check", ctrl.healthCheck);
router.post("/pension", ctrl.pensionFinder);
router.post("/emergency", ctrl.emergency);
router.post("/mental", ctrl.mentalSupport);
router.post("/menopause/log", ctrl.logMenopause);
router.get("/menopause/logs/:userId", ctrl.getMenopauseLogs);
router.get("/menopause/dashboard/:userId", ctrl.getMenopauseDashboard);
router.post("/menopause/chat", ctrl.menopauseChat);
module.exports = router;
