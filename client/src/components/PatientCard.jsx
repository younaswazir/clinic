import { Edit3 } from "lucide-react";

export default function PatientCard({ patient, state, canEdit, onEdit }) {
  const patientAppointments = state.appointments.filter((item) => item.patient?._id === patient._id);
  const patientPrescriptions = state.prescriptions.filter((item) => item.patient?._id === patient._id);
  const patientDiagnoses = state.diagnoses.filter((item) => item.patient?._id === patient._id);

  return (
    <div className="list-item">
      <strong>{patient.name}</strong>
      <span>{patient.age} years - {patient.gender} - {patient.contact}</span>
      <small>{patient.bloodGroup || "Blood group not set"} {patient.allergies?.length ? `- Allergies: ${patient.allergies.join(", ")}` : ""}</small>
      <div className="timeline-row">
        <span>{patientAppointments.length} appointments</span>
        <span>{patientPrescriptions.length} prescriptions</span>
        <span>{patientDiagnoses.length} diagnosis logs</span>
      </div>
      {canEdit && (
        <button className="icon-button" onClick={() => onEdit(patient)}>
          <Edit3 size={16} /> Edit
        </button>
      )}
    </div>
  );
}
