const router = require("express").Router();
const auth = require("../auth/authMiddleware");
const ctrl = require("./studentController");

router.get("/dashboard", ctrl.dashboard);

router.post("/period/save", auth, ctrl.savePeriod);
router.post("/period/predict", auth, ctrl.predictPeriod);

router.post("/scholarship/find", ctrl.findScholarship);

router.post("/career/chat", auth, ctrl.chatBot);

module.exports = router;
