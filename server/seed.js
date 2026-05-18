require("dotenv").config();
const connectDB = require("./config/db");
const User = require("./models/User");
const Patient = require("./models/Patient");
const Appointment = require("./models/Appointment");
const Prescription = require("./models/Prescription");
const DiagnosisLog = require("./models/DiagnosisLog");

async function seed() {
  await connectDB();
  await Promise.all([
    User.deleteMany({}),
    Patient.deleteMany({}),
    Appointment.deleteMany({}),
    Prescription.deleteMany({}),
    DiagnosisLog.deleteMany({}),
  ]);

  const [admin, doctor, receptionist, patientUser] = await User.create([
    { name: "Admin User", email: "admin@clinic.test", password: "password123", role: "admin", subscriptionPlan: "pro" },
    { name: "Dr. Sara Khan", email: "doctor@clinic.test", password: "password123", role: "doctor", subscriptionPlan: "pro" },
    { name: "Reception Desk", email: "reception@clinic.test", password: "password123", role: "receptionist", subscriptionPlan: "free" },
    { name: "Ali Patient", email: "patient@clinic.test", password: "password123", role: "patient", subscriptionPlan: "free" },
  ]);

  const patient = await Patient.create({
    user: patientUser._id,
    name: "Ali Patient",
    age: 29,
    gender: "male",
    contact: "0300-1234567",
    bloodGroup: "B+",
    allergies: ["Penicillin"],
    chronicConditions: ["Seasonal asthma"],
    createdBy: receptionist._id,
  });

  const appointment = await Appointment.create({
    patient: patient._id,
    doctor: doctor._id,
    bookedBy: receptionist._id,
    date: new Date(Date.now() + 86400000),
    reason: "Fever and cough",
    status: "confirmed",
  });

  await Prescription.create({
    patient: patient._id,
    doctor: doctor._id,
    appointment: appointment._id,
    diagnosis: "Seasonal flu",
    medicines: [{ name: "Paracetamol", dosage: "500mg", frequency: "Twice daily", duration: "3 days" }],
    instructions: "Take rest and fluids.",
    aiExplanation: "This medicine helps manage fever and discomfort while your body recovers.",
    lifestyleAdvice: "Rest, hydrate, and avoid cold drinks.",
  });

  await DiagnosisLog.create({
    patient: patient._id,
    doctor: doctor._id,
    symptoms: "Fever, cough, fatigue",
    age: patient.age,
    gender: patient.gender,
    possibleConditions: ["Seasonal flu", "Viral infection"],
    suggestedTests: ["CBC"],
    riskLevel: "low",
    aiResponse: "Low-risk symptoms consistent with a viral upper respiratory infection.",
  });

  console.log("Seed complete");
  console.log("admin@clinic.test / password123");
  console.log("doctor@clinic.test / password123");
  console.log("reception@clinic.test / password123");
  console.log("patient@clinic.test / password123");
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
