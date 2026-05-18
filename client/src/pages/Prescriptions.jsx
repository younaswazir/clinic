import { Pill, FileDown } from "lucide-react";
import Select from "../components/Select";
import { useClinic } from "../context/ClinicContext";

export default function Prescriptions() {
  const {
    state,
    rxForm: form,
    setRxForm: setForm,
    createPrescription: onSubmit,
    downloadPrescription: onDownload,
    user,
  } = useClinic();

  function setMedicine(index, key, value) {
    const medicines = form.medicines.map((medicine, i) => (i === index ? { ...medicine, [key]: value } : medicine));
    setForm({ ...form, medicines });
  }

  return (
    <section className="two-column">
      {user.role === "doctor" && (
        <form className="panel form-grid" onSubmit={onSubmit}>
          <h2><Pill size={18} /> Write prescription</h2>
          <Select label="Patient" value={form.patient} onChange={(value) => setForm({ ...form, patient: value })} rows={state.patients} />
          <input required placeholder="Diagnosis" value={form.diagnosis} onChange={(e) => setForm({ ...form, diagnosis: e.target.value })} />
          {form.medicines.map((medicine, index) => (
            <div className="medicine-row" key={index}>
              <input required placeholder="Medicine" value={medicine.name} onChange={(e) => setMedicine(index, "name", e.target.value)} />
              <input required placeholder="Dosage" value={medicine.dosage} onChange={(e) => setMedicine(index, "dosage", e.target.value)} />
              <input placeholder="Frequency" value={medicine.frequency} onChange={(e) => setMedicine(index, "frequency", e.target.value)} />
              <input placeholder="Duration" value={medicine.duration} onChange={(e) => setMedicine(index, "duration", e.target.value)} />
            </div>
          ))}
          <textarea placeholder="Notes and instructions" value={form.instructions} onChange={(e) => setForm({ ...form, instructions: e.target.value })} />
          <button type="button" className="secondary" onClick={() => setForm({ ...form, medicines: [...form.medicines, { name: "", dosage: "", frequency: "", duration: "" }] })}>Add medicine</button>
          <button className="primary">Create prescription</button>
        </form>
      )}
      <div className="panel list-panel">
        <h2>Prescription history</h2>
        {state.prescriptions.map((rx) => (
          <div className="list-item" key={rx._id}>
            <strong>{rx.patient?.name} - {rx.diagnosis}</strong>
            <span>{rx.medicines.map((m) => `${m.name} ${m.dosage}`).join(", ")}</span>
            <button className="icon-button" onClick={() => onDownload(rx._id)} title="Download PDF"><FileDown size={17} /> PDF</button>
          </div>
        ))}
      </div>
    </section>
  );
}
