const PDFDocument = require("pdfkit");
const Prescription = require("../models/Prescription");
const Patient = require("../models/Patient");
const { explainPrescription } = require("../services/aiService");

const getPrescriptions = async (req, res) => {
  const filter = {};
  if (req.user.role === "doctor") filter.doctor = req.user._id;
  if (req.user.role === "patient") {
    const patient = await Patient.findOne({ user: req.user._id });
    filter.patient = patient?._id;
  }

  const prescriptions = await Prescription.find(filter)
    .populate("patient", "name age gender contact")
    .populate("doctor", "name")
    .sort({ createdAt: -1 });

  res.json(prescriptions);
};

const createPrescription = async (req, res) => {
  const ai = await explainPrescription({ diagnosis: req.body.diagnosis, medicines: req.body.medicines || [] });
  const prescription = await Prescription.create({
    ...req.body,
    doctor: req.user._id,
    aiExplanation: ai.explanation,
    lifestyleAdvice: ai.lifestyleAdvice,
  });
  res.status(201).json(await prescription.populate(["patient", "doctor"]));
};

const downloadPrescriptionPdf = async (req, res) => {
  const prescription = await Prescription.findById(req.params.id).populate("patient").populate("doctor", "name email");
  if (!prescription) return res.status(404).json({ message: "Prescription not found" });
  if (req.user.role === "patient" && String(prescription.patient.user) !== String(req.user._id)) {
    return res.status(403).json({ message: "You can only download your own prescription" });
  }
  if (req.user.role === "doctor" && String(prescription.doctor._id) !== String(req.user._id)) {
    return res.status(403).json({ message: "You can only download prescriptions created by you" });
  }

  const doc = new PDFDocument({ margin: 48 });
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename=prescription-${prescription._id}.pdf`);
  doc.pipe(res);
  doc.fontSize(20).text("AI Clinic Prescription", { align: "center" });
  doc.moveDown();
  doc.fontSize(12).text(`Patient: ${prescription.patient.name}`);
  doc.text(`Age/Gender: ${prescription.patient.age} / ${prescription.patient.gender}`);
  doc.text(`Doctor: ${prescription.doctor.name}`);
  doc.text(`Date: ${prescription.createdAt.toDateString()}`);
  doc.moveDown();
  doc.fontSize(14).text(`Diagnosis: ${prescription.diagnosis}`);
  doc.moveDown();
  doc.fontSize(13).text("Medicines");
  prescription.medicines.forEach((medicine, index) => {
    doc.fontSize(11).text(`${index + 1}. ${medicine.name} - ${medicine.dosage} ${medicine.frequency || ""} ${medicine.duration || ""}`);
  });
  doc.moveDown();
  doc.text(`Instructions: ${prescription.instructions || "Follow doctor advice."}`);
  if (prescription.allowPatientExplanation && prescription.aiExplanation) {
    doc.moveDown().fontSize(13).text("Simple Explanation");
    doc.fontSize(11).text(prescription.aiExplanation);
  }
  doc.end();
};

module.exports = {
  getPrescriptions,
  createPrescription,
  downloadPrescriptionPdf,
};
