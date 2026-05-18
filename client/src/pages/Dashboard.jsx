import { Users, Stethoscope, CalendarDays, ClipboardPlus } from "lucide-react";
import Metric from "../components/Metric";
import Chart from "../components/Chart";
import { useClinic } from "../context/ClinicContext";

export default function Dashboard() {
  const { state, user } = useClinic();
  const s = state.summary || {};
  const trendRows = mergeTrends(state.trends);

  return (
    <>
      <section className="metric-grid">
        <Metric icon={Users} label="Patients" value={s.totalPatients || 0} />
        <Metric icon={Stethoscope} label="Doctors" value={s.totalDoctors || 0} />
        <Metric icon={CalendarDays} label="Monthly appointments" value={s.monthlyAppointments || 0} />
        <Metric icon={ClipboardPlus} label={user.role === "doctor" ? "Prescriptions" : "Revenue"} value={user.role === "doctor" ? s.prescriptionCount || 0 : `Rs ${s.revenue || 0}`} />
      </section>
      <section className="two-column">
        <div className="panel">
          <h2>Appointment trend</h2>
          <Chart rows={trendRows} type="area" />
        </div>
        <div className="panel">
          <h2>Prescription trend</h2>
          <Chart rows={trendRows} type="bar" />
        </div>
      </section>
      <section className="insight-row">
        <div><strong>Most common diagnosis</strong><span>{s.mostCommonDiagnosis || "No diagnosis yet"}</span></div>
        <div><strong>Patient load forecast</strong><span>{s.forecast || 0} expected visits</span></div>
        <div><strong>Access</strong><span>{user.subscriptionPlan === "pro" ? "AI and advanced analytics enabled" : "Free plan with feature limits"}</span></div>
      </section>
    </>
  );
}

function mergeTrends(trends) {
  const map = new Map();
  trends.appointments?.forEach((row) => map.set(row._id, { month: row._id, appointments: row.count, prescriptions: 0 }));
  trends.prescriptions?.forEach((row) => {
    const existing = map.get(row._id) || { month: row._id, appointments: 0, prescriptions: 0 };
    existing.prescriptions = row.count;
    map.set(row._id, existing);
  });
  return [...map.values()].length ? [...map.values()] : [{ month: "Demo", appointments: 0, prescriptions: 0 }];
}
