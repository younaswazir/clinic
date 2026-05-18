const Patient = require("../models/Patient");
const User = require("../models/User");
const Appointment = require("../models/Appointment");
const Prescription = require("../models/Prescription");
const DiagnosisLog = require("../models/DiagnosisLog");

const getAnalyticsSummary = async (req, res) => {
  if (!["admin", "doctor"].includes(req.user.role)) {
    return res.json({
      totalPatients: 0,
      totalDoctors: 0,
      monthlyAppointments: 0,
      revenue: 0,
      mostCommonDiagnosis: "Available for admin and doctors",
      prescriptionCount: 0,
      forecast: 0,
    });
  }

  const doctorFilter = req.user.role === "doctor" ? { doctor: req.user._id } : {};
  const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const [totalPatients, totalDoctors, monthlyAppointments, prescriptions, completed, diagnoses] = await Promise.all([
    Patient.countDocuments(),
    User.countDocuments({ role: "doctor" }),
    Appointment.countDocuments({ ...doctorFilter, date: { $gte: startOfMonth } }),
    Prescription.countDocuments(doctorFilter),
    Appointment.countDocuments({ ...doctorFilter, status: "completed" }),
    DiagnosisLog.find(doctorFilter),
  ]);

  const common = diagnoses.reduce((acc, item) => {
    item.possibleConditions.forEach((condition) => {
      acc[condition] = (acc[condition] || 0) + 1;
    });
    return acc;
  }, {});
  const mostCommonDiagnosis = Object.entries(common).sort((a, b) => b[1] - a[1])[0]?.[0] || "No diagnosis yet";

  res.json({
    totalPatients,
    totalDoctors,
    monthlyAppointments,
    revenue: completed * 1500,
    mostCommonDiagnosis,
    prescriptionCount: prescriptions,
    forecast: Math.max(monthlyAppointments + Math.ceil(monthlyAppointments * 0.15), 1),
  });
};

const getAnalyticsTrends = async (req, res) => {
  if (!["admin", "doctor"].includes(req.user.role)) {
    return res.json({ appointments: [], prescriptions: [] });
  }
  const appointments = await Appointment.aggregate([
    { $group: { _id: { $dateToString: { format: "%Y-%m", date: "$date" } }, count: { $sum: 1 } } },
    { $sort: { _id: 1 } },
    { $limit: 6 },
  ]);
  const prescriptions = await Prescription.aggregate([
    { $group: { _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } }, count: { $sum: 1 } } },
    { $sort: { _id: 1 } },
    { $limit: 6 },
  ]);
  res.json({ appointments, prescriptions });
};

module.exports = {
  getAnalyticsSummary,
  getAnalyticsTrends,
};
