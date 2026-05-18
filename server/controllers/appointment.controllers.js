const Appointment = require("../models/Appointment");
const Patient = require("../models/Patient");

const getAppointments = async (req, res) => {
  const filter = {};
  if (req.user.role === "doctor") filter.doctor = req.user._id;
  if (req.user.role === "patient") {
    const patient = await Patient.findOne({ user: req.user._id });
    filter.patient = patient?._id;
  }

  const appointments = await Appointment.find(filter)
    .populate("patient", "name age gender contact")
    .populate("doctor", "name email")
    .sort({ date: 1 });

  res.json(appointments);
};

const createAppointment = async (req, res) => {
  const patientId = req.user.role === "patient" ? (await Patient.findOne({ user: req.user._id }))?._id : req.body.patient;
  const appointment = await Appointment.create({ ...req.body, patient: patientId, bookedBy: req.user._id });
  res.status(201).json(await appointment.populate(["patient", "doctor"]));
};

const updateAppointment = async (req, res) => {
  const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    .populate("patient", "name")
    .populate("doctor", "name");
  if (!appointment) return res.status(404).json({ message: "Appointment not found" });
  res.json(appointment);
};

const cancelAppointment = async (req, res) => {
  const appointment = await Appointment.findByIdAndUpdate(req.params.id, { status: "cancelled" }, { new: true });
  if (!appointment) return res.status(404).json({ message: "Appointment not found" });
  res.json(appointment);
};

module.exports = {
  getAppointments,
  createAppointment,
  updateAppointment,
  cancelAppointment,
};
