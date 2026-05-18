import { HeartPulse, Loader2, ShieldCheck, UserRoundPlus } from "lucide-react";
import { useClinic } from "../context/ClinicContext";
import { demoUsers } from "../services/api";

export default function Login() {
  const {
    busy,
    message,
    authMode,
    setAuthMode,
    login,
    setLogin,
    signup,
    setSignup,
    handleLogin,
    handleSignup,
  } = useClinic();

  return (
    <main className="login-shell">
      <section className="login-panel">
        <div className="brand-mark">
          <HeartPulse size={28} />
        </div>
        <h1>Clinic Management </h1>
        <p>Dashboard for clinic operations, smart diagnosis, prescriptions, and analytics.</p>
        <div className="auth-tabs">
          <button className={authMode === "login" ? "active" : ""} onClick={() => setAuthMode("login")}>Login</button>
          <button className={authMode === "signup" ? "active" : ""} onClick={() => setAuthMode("signup")}>Patient signup</button>
        </div>
        {authMode === "login" ? (
          <>
            <form onSubmit={handleLogin} className="stack">
              <label>Email<input value={login.email} onChange={(e) => setLogin({ ...login, email: e.target.value })} /></label>
              <label>Password<input type="password" value={login.password} onChange={(e) => setLogin({ ...login, password: e.target.value })} /></label>
              <button className="primary" disabled={busy}>{busy ? <Loader2 className="spin" size={18} /> : <ShieldCheck size={18} />} Login</button>
            </form>
            <div className="demo-grid">
              {demoUsers.map(([label, email]) => (
                <button key={email} className="ghost" onClick={() => setLogin({ email, password: "password123" })}>{label}</button>
              ))}
            </div>
          </>
        ) : (
          <form onSubmit={handleSignup} className="stack">
            <label>Name<input required value={signup.name} onChange={(e) => setSignup({ ...signup, name: e.target.value })} /></label>
            <label>Email<input required type="email" value={signup.email} onChange={(e) => setSignup({ ...signup, email: e.target.value })} /></label>
            <label>Password<input required type="password" value={signup.password} onChange={(e) => setSignup({ ...signup, password: e.target.value })} /></label>
            <div className="split-fields">
              <label>Age<input required type="number" value={signup.age} onChange={(e) => setSignup({ ...signup, age: e.target.value })} /></label>
              <label>Gender<select value={signup.gender} onChange={(e) => setSignup({ ...signup, gender: e.target.value })}><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option></select></label>
            </div>
            <label>Contact<input required value={signup.contact} onChange={(e) => setSignup({ ...signup, contact: e.target.value })} /></label>
            <button className="primary" disabled={busy}>{busy ? <Loader2 className="spin" size={18} /> : <UserRoundPlus size={18} />} Create patient account</button>
            <p className="small-note">Doctors and receptionists are added by the clinic admin from the Staff page.</p>
          </form>
        )}
        {message && <p className="alert">{message}</p>}
      </section>
    </main>
  );
}
