const safetyController = require("./safetyController");
const router = require("express").Router();
const ctrl = require("./safetyController");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });

const mlController = require("./mlScreamController");

router.post("/ml-scream",
    upload.single("audio"),
    mlController.analyzeScream
);
router.get("/dashboard", ctrl.dashboard);

router.post("/sos", ctrl.sendSOS);
router.post("/location", ctrl.shareLocation);
router.post("/fake-call", ctrl.fakeCall);
router.get("/tips", ctrl.safetyTips);
router.post("/save-contact", ctrl.saveContact);
router.post("/sos", safetyController.sosAlert);
router.post("/sos-call", safetyController.sosCall);
module.exports = router;
