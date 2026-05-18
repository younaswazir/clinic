const express = require("express");
const router = express.Router();
const patientControllers = require("../controllers/patient.controllers");
const { protect, allowRoles } = require("../middleware/auth");
const wrapAsync = require("../utils/wrapAsync");

router
  .route("/")
  .get(protect, wrapAsync(patientControllers.getPatients))
  .post(protect, allowRoles("admin", "receptionist"), wrapAsync(patientControllers.createPatient));

router.get("/:id/timeline", protect, wrapAsync(patientControllers.getPatientTimeline));

router
  .route("/:id")
  .get(protect, wrapAsync(patientControllers.showPatient))
  .patch(protect, allowRoles("admin", "receptionist"), wrapAsync(patientControllers.updatePatient));

module.exports = router;
