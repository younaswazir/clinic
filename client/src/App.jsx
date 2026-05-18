import {
  Activity,
  BarChart3,
  CalendarDays,
  HeartPulse,
  Loader2,
  LogOut,
  Pill,
  Sparkles,
  UserCog,
  Users,
} from "lucide-react";
import "./index.css";
import { ClinicProvider, useClinic } from "./context/ClinicContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Appointments from "./pages/Appointments";
import Prescriptions from "./pages/Prescriptions";
import Staff from "./pages/Staff";
import AiAssist from "./pages/AiAssist";

const viewLabels = {
  dashboard: "Analytics dashboard",
  patients: "Patient management",
  appointments: "Appointment schedule",
  prescriptions: "Prescription system",
  staff: "Staff management",
  ai: "Smart diagnosis",
};

function AppContent() {
  const {
    token,
    user,
    view,
    setView,
    busy,
    message,
    loadData,
    logout,
  } = useClinic();

  if (!token) {
    return <Login />;
  }

  const nav = [
    ["dashboard", "Dashboard", BarChart3],
    ["patients", "Patients", Users],
    ["appointments", "Appointments", CalendarDays],
    ["prescriptions", "Prescriptions", Pill],
    ...(user.role === "admin" ? [["staff", "Staff", UserCog]] : []),
    ...(user.role === "doctor" ? [["ai", "AI Assist", Sparkles]] : []),
  ];

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand-row"><HeartPulse /><span>ClinicOS</span></div>
        <nav>
          {nav.map(([key, label, Icon]) => (
            <button key={key} className={view === key ? "active" : ""} onClick={() => setView(key)}>
              <Icon size={18} /> {label}
            </button>
          ))}
        </nav>
        <div className="profile-card">
          <strong>{user.name}</strong>
          <span>{user.role} - {user.subscriptionPlan} plan</span>
          <button className="ghost" onClick={logout}><LogOut size={16} /> Logout</button>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <h1>{viewLabels[view]}</h1>
          </div>
          <button className="secondary" onClick={loadData} disabled={busy}>{busy ? <Loader2 className="spin" size={18} /> : <Activity size={18} />} Sync</button>
        </header>
        {message && <div className="notice">{message}</div>}
        {view === "dashboard" && <Dashboard />}
        {view === "patients" && <Patients />}
        {view === "appointments" && <Appointments />}
        {view === "prescriptions" && <Prescriptions />}
        {view === "staff" && <Staff />}
        {view === "ai" && <AiAssist />}
      </section>
    </main>
  );
}

function App() {
  return (
    <ClinicProvider>
      <AppContent />
    </ClinicProvider>
  );
}

export default App;
