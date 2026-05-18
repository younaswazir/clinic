const mongoose = require("mongoose");

const diagnosisLogSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    symptoms: { type: String, required: true, trim: true },
    age: Number,
    gender: String,
    history: String,
    possibleConditions: [{ type: String }],
    suggestedTests: [{ type: String }],
    riskLevel: { type: String, enum: ["low", "medium", "high"], default: "low" },
    aiResponse: { type: String, required: true },
    source: { type: String, default: "fallback" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("DiagnosisLog", diagnosisLogSchema);
