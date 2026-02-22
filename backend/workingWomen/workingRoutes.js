const router = require("express").Router();
const ctrl = require("./workingController");

router.get("/dashboard", ctrl.dashboard);

router.post("/salary", ctrl.salaryPredictor);
router.post("/career", ctrl.careerGrowth);
router.get("/rights", ctrl.workplaceRights);
router.post("/finance", ctrl.financialPlanning);
router.get("/stress", ctrl.stressSupport);

module.exports = router;
