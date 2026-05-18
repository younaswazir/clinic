const Patient = require("../models/Patient");
const Appointment = require("../models/Appointment");
const Prescription = require("../models/Prescription");
const DiagnosisLog = require("../models/DiagnosisLog");

const getPatients = async (req, res) => {
  const filter = req.user.role === "patient" ? { user: req.user._id } : {};
  const patients = await Patient.find(filter).sort({ createdAt: -1 }).populate("user", "email");
  res.json(patients);
};

const createPatient = async (req, res) => {
  const limit = req.user.subscriptionPlan === "free" ? 50 : Infinity;
  const count = await Patient.countDocuments();
  if (count >= limit) return res.status(402).json({ message: "Free plan patient limit reached" });

  const patient = await Patient.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json(patient);
};

const showPatient = async (req, res) => {
  const patient = await Patient.findById(req.params.id);
  if (!patient) return res.status(404).json({ message: "Patient not found" });
  if (req.user.role === "patient" && String(patient.user) !== String(req.user._id)) {
    return res.status(403).json({ message: "You can only view your own profile" });
  }
  res.json(patient);
};

const updatePatient = async (req, res) => {
  const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!patient) return res.status(404).json({ message: "Patient not found" });
  res.json(patient);
};

const getPatientTimeline = async (req, res) => {
  const patient = await Patient.findById(req.params.id);
  if (!patient) return res.status(404).json({ message: "Patient not found" });
  if (req.user.role === "patient" && String(patient.user) !== String(req.user._id)) {
    return res.status(403).json({ message: "You can only view your own timeline" });
  }

  const [appointments, prescriptions, diagnoses] = await Promise.all([
    Appointment.find({ patient: req.params.id }).populate("doctor", "name").sort({ date: -1 }),
    Prescription.find({ patient: req.params.id }).populate("doctor", "name").sort({ createdAt: -1 }),
    DiagnosisLog.find({ patient: req.params.id }).populate("doctor", "name").sort({ createdAt: -1 }),
  ]);
  res.json({ appointments, prescriptions, diagnoses });
};

module.exports = {
  getPatients,
  createPatient,
  showPatient,
  updatePatient,
  getPatientTimeline,
};
