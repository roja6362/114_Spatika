const {
  logPostpartum,
  getPostpartumLogs,
  getPostpartumDashboard
} = require("./motherController");
const router = require("express").Router();
const auth = require("../auth/authMiddleware");
const ctrl = require("./motherController");

router.get("/dashboard", ctrl.dashboard);

router.post("/calculate-week", ctrl.calculateWeek);
router.post("/nutrition", ctrl.nutritionGuide);
router.post("/hospital", ctrl.findHospital);
router.post("/postpartum/log", logPostpartum);
router.get("/postpartum/logs/:userId", getPostpartumLogs);
router.get("/postpartum/dashboard/:userId", getPostpartumDashboard);
router.post("/postpartum/reminder", ctrl.sendWeeklyReminder);
router.get("/postpartum/education", ctrl.getPostpartumEducation);
router.post("/postpartum/chat", ctrl.motherhoodChat);
router.post("/postpartum/video-token", ctrl.getDoctorCallToken);
router.get("/lifecycle-score/:userId", ctrl.getLifecycleScore);
module.exports = router;
