import { Sparkles } from "lucide-react";
import Select from "../components/Select";
import { useClinic } from "../context/ClinicContext";

export default function AiAssist() {
  const {
    state,
    aiForm: form,
    setAiForm: setForm,
    runAi: onSubmit,
    user,
  } = useClinic();

  return (
    <section className="two-column">
      <form className="panel form-grid" onSubmit={onSubmit}>
        <h2><Sparkles size={18} /> Smart symptom checker</h2>
        {user.subscriptionPlan === "free" && user.role !== "doctor" && <p className="alert">AI features are gated behind the Pro plan.</p>}
        <Select label="Patient" value={form.patient} onChange={(value) => setForm({ ...form, patient: value })} rows={state.patients} />
        <textarea required placeholder="Symptoms" value={form.symptoms} onChange={(e) => setForm({ ...form, symptoms: e.target.value })} />
        <textarea placeholder="Relevant history" value={form.history} onChange={(e) => setForm({ ...form, history: e.target.value })} />
        <button className="primary">Run AI check</button>
      </form>
      <div className="panel list-panel">
        <h2>Risk flagging</h2>
        {state.diagnoses.map((log) => (
          <div className="list-item" key={log._id}>
            <strong>{log.patient?.name} - {log.riskLevel} risk</strong>
            <span>{log.possibleConditions.join(", ")}</span>
            <small>{log.aiResponse}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
