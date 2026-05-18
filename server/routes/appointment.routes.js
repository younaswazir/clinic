const express = require("express");
const router = express.Router();
const appointmentControllers = require("../controllers/appointment.controllers");
const { protect, allowRoles } = require("../middleware/auth");
const wrapAsync = require("../utils/wrapAsync");

router
  .route("/")
  .get(protect, wrapAsync(appointmentControllers.getAppointments))
  .post(protect, allowRoles("admin", "receptionist", "patient"), wrapAsync(appointmentControllers.createAppointment));

router
  .route("/:id")
  .patch(protect, allowRoles("admin", "receptionist", "doctor"), wrapAsync(appointmentControllers.updateAppointment))
  .delete(protect, allowRoles("admin", "receptionist", "patient"), wrapAsync(appointmentControllers.cancelAppointment));

module.exports = router;
