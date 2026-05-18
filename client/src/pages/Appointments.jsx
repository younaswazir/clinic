import { CalendarDays, CheckCircle2, XCircle } from "lucide-react";
import Select from "../components/Select";
import { useClinic } from "../context/ClinicContext";

export default function Appointments() {
  const {
    state,
    appointmentForm: form,
    setAppointmentForm: setForm,
    bookAppointment: onSubmit,
    updateAppointmentStatus: onStatusChange,
    user,
  } = useClinic();

  return (
    <section className="two-column">
      {["admin", "receptionist", "patient"].includes(user.role) && (
        <form className="panel form-grid" onSubmit={onSubmit}>
          <h2><CalendarDays size={18} /> Book appointment</h2>
          {user.role !== "patient" && <Select label="Patient" value={form.patient} onChange={(value) => setForm({ ...form, patient: value })} rows={state.patients} />}
          <Select label="Doctor" value={form.doctor} onChange={(value) => setForm({ ...form, doctor: value })} rows={state.doctors} />
          <input required type="datetime-local" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <input placeholder="Reason" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
          <button className="primary">Book appointment</button>
        </form>
      )}
      <div className="panel list-panel">
        <h2>Daily schedule</h2>
        {state.appointments.map((appointment) => (
          <div className="list-item" key={appointment._id}>
            <strong>{appointment.patient?.name}</strong>
            <span>{appointment.doctor?.name} - {new Date(appointment.date).toLocaleString()}</span>
            <small className={`status ${appointment.status}`}>{appointment.status}</small>
            {["admin", "receptionist", "doctor"].includes(user.role) && appointment.status !== "cancelled" && (
              <div className="action-row">
                <button className="icon-button" onClick={() => onStatusChange(appointment._id, "confirmed")}><CheckCircle2 size={16} /> Confirm</button>
                <button className="icon-button" onClick={() => onStatusChange(appointment._id, "completed")}><CheckCircle2 size={16} /> Complete</button>
                <button className="icon-button danger" onClick={() => onStatusChange(appointment._id, "cancelled")}><XCircle size={16} /> Cancel</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
