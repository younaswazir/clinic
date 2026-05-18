const DiagnosisLog = require("../models/DiagnosisLog");
const Patient = require("../models/Patient");
const { smartSymptomChecker } = require("../services/aiService");

const getDiagnosisLogs = async (req, res) => {
  let filter = {};
  if (req.user.role === "doctor") filter.doctor = req.user._id;
  if (req.user.role === "patient") {
    const patient = await Patient.findOne({ user: req.user._id });
    filter.patient = patient?._id;
  }
  if (req.user.role === "receptionist") return res.json([]);
  const logs = await DiagnosisLog.find(filter).populate("patient", "name age gender").populate("doctor", "name").sort({ createdAt: -1 });
  res.json(logs);
};

const runSymptomChecker = async (req, res) => {
  const patient = await Patient.findById(req.body.patient);
  if (!patient) return res.status(404).json({ message: "Patient not found" });

  const result = await smartSymptomChecker({
    symptoms: req.body.symptoms,
    age: req.body.age || patient.age,
    gender: req.body.gender || patient.gender,
    history: req.body.history || patient.chronicConditions?.join(", "),
  });

  const log = await DiagnosisLog.create({
    patient: patient._id,
    doctor: req.user._id,
    symptoms: req.body.symptoms,
    age: req.body.age || patient.age,
    gender: req.body.gender || patient.gender,
    history: req.body.history,
    ...result,
  });

  res.status(201).json(log);
};

module.exports = {
  getDiagnosisLogs,
  runSymptomChecker,
};
