const express = require("express");
const router = express.Router();
const controller = require("./postpartumController");

router.get("/dashboard", controller.dashboard);

module.exports = router;