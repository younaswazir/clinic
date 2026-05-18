const express = require("express");
const router = express.Router();
const prescriptionControllers = require("../controllers/prescription.controllers");
const { protect, allowRoles } = require("../middleware/auth");
const wrapAsync = require("../utils/wrapAsync");

router
  .route("/")
  .get(protect, wrapAsync(prescriptionControllers.getPrescriptions))
  .post(protect, allowRoles("doctor"), wrapAsync(prescriptionControllers.createPrescription));

router.get("/:id/pdf", protect, wrapAsync(prescriptionControllers.downloadPrescriptionPdf));

module.exports = router;
