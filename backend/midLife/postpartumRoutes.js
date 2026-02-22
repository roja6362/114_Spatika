const express = require("express");
const router = express.Router();
const {
  logPostpartum,
  getPostpartumLogs
} = require("./postpartumController");

router.post("/postpartum/log", logPostpartum);
router.get("/postpartum/logs/:userId", getPostpartumLogs);

module.exports = router;