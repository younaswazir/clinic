const express = require("express");
const router = express.Router();
const diagnosisControllers = require("../controllers/diagnosis.controllers");
const { protect, allowRoles, requireFeature } = require("../middleware/auth");
const wrapAsync = require("../utils/wrapAsync");

router.get("/", protect, wrapAsync(diagnosisControllers.getDiagnosisLogs));

router.post(
  "/symptom-checker",
  protect,
  allowRoles("doctor"),
  requireFeature("ai"),
  wrapAsync(diagnosisControllers.runSymptomChecker),
);

module.exports = router;
