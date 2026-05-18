import { UserCog } from "lucide-react";
import { useClinic } from "../context/ClinicContext";

export default function Staff() {
  const {
    state,
    staffForm: form,
    setStaffForm: setForm,
    createStaff: onSubmit,
  } = useClinic();

  return (
    <section className="two-column">
      <form className="panel form-grid" onSubmit={onSubmit}>
        <h2><UserCog size={18} /> Add doctor or receptionist</h2>
        <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input required type="password" placeholder="Temporary password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="doctor">Doctor</option>
          <option value="receptionist">Receptionist</option>
        </select>
        <select value={form.subscriptionPlan} onChange={(e) => setForm({ ...form, subscriptionPlan: e.target.value })}>
          <option value="pro">Pro plan</option>
          <option value="free">Free plan</option>
        </select>
        <button className="primary">Create account</button>
      </form>
      <div className="panel list-panel">
        <h2>Clinic users</h2>
        {state.users.map((item) => (
          <div className="list-item" key={item._id}>
            <strong>{item.name}</strong>
            <span>{item.email}</span>
            <small>{item.role} - {item.subscriptionPlan} plan</small>
          </div>
        ))}
      </div>
    </section>
  );
}
