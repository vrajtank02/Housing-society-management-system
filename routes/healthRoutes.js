const express = require("express");
const router = express.Router();
const { getHome, getHealth } = require("../controllers/healthController");
router.get("/", getHome);
router.get("/health", getHealth);
module.exports = router;
