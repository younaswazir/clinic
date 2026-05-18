import { UserRoundPlus } from "lucide-react";
import PatientCard from "../components/PatientCard";
import { useClinic, emptyPatientForm } from "../context/ClinicContext";

export default function Patients() {
  const {
    state,
    patientForm: form,
    setPatientForm: setForm,
    createOrUpdatePatient: onSubmit,
    user,
    editingPatientId,
    setEditingPatientId,
  } = useClinic();

  function editPatient(patient) {
    setEditingPatientId(patient._id);
    setForm({
      name: patient.name || "",
      age: patient.age || "",
      gender: patient.gender || "male",
      contact: patient.contact || "",
      bloodGroup: patient.bloodGroup || "",
      address: patient.address || "",
    });
  }

  return (
    <section className="two-column">
      {["admin", "receptionist"].includes(user.role) && (
        <form className="panel form-grid" onSubmit={onSubmit}>
          <h2><UserRoundPlus size={18} /> {editingPatientId ? "Edit patient" : "Add patient"}</h2>
          <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input required type="number" placeholder="Age" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
          <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option></select>
          <input required placeholder="Contact" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} />
          <input placeholder="Blood group" value={form.bloodGroup} onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })} />
          <input placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          <button className="primary">{editingPatientId ? "Update patient" : "Save patient"}</button>
          {editingPatientId && (
            <button type="button" className="secondary" onClick={() => { setEditingPatientId(""); setForm(emptyPatientForm); }}>Cancel edit</button>
          )}
        </form>
      )}
      <div className="panel list-panel">
        <h2>Patient profiles</h2>
        {state.patients.map((patient) => (
          <PatientCard
            key={patient._id}
            patient={patient}
            state={state}
            canEdit={["admin", "receptionist"].includes(user.role)}
            onEdit={editPatient}
          />
        ))}
      </div>
    </section>
  );
}
