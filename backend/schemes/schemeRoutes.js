const express = require("express");
const router = express.Router();
const schemeController = require("./schemeController");

router.post("/recommend", schemeController.recommendSchemes);

module.exports = router;
