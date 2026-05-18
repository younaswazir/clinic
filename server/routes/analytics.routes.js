const express = require("express");
const router = express.Router();
const analyticsControllers = require("../controllers/analytics.controllers");
const { protect } = require("../middleware/auth");
const wrapAsync = require("../utils/wrapAsync");

router.get("/summary", protect, wrapAsync(analyticsControllers.getAnalyticsSummary));
router.get("/trends", protect, wrapAsync(analyticsControllers.getAnalyticsTrends));

module.exports = router;
