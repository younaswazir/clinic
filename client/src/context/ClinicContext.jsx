import { createContext, useContext, useState, useEffect } from "react";
import { api } from "../services/api";

const ClinicContext = createContext();

export const emptyPatientForm = { name: "", age: "", gender: "male", contact: "", bloodGroup: "", address: "" };

export function ClinicProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("clinicToken") || "");
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("clinicUser") || "null"));
  const [view, setView] = useState("dashboard");
  const [state, setState] = useState({
    patients: [],
    appointments: [],
    prescriptions: [],
    diagnoses: [],
    doctors: [],
    users: [],
    summary: null,
    trends: { appointments: [], prescriptions: [] },
  });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [authMode, setAuthMode] = useState("login");
  const [login, setLogin] = useState({ email: "admin@clinic.test", password: "password123" });
  const [signup, setSignup] = useState({ name: "", email: "", password: "", age: "", gender: "male", contact: "" });
  const [patientForm, setPatientForm] = useState(emptyPatientForm);
  const [editingPatientId, setEditingPatientId] = useState("");
  const [staffForm, setStaffForm] = useState({ name: "", email: "", password: "password123", role: "doctor", subscriptionPlan: "pro" });
  const [appointmentForm, setAppointmentForm] = useState({ patient: "", doctor: "", date: "", reason: "" });
  const [rxForm, setRxForm] = useState({
    patient: "",
    diagnosis: "",
    instructions: "",
    medicines: [{ name: "", dosage: "", frequency: "", duration: "" }],
  });
  const [aiForm, setAiForm] = useState({ patient: "", symptoms: "", history: "" });

  async function loadData() {
    if (!token) return;
    setBusy(true);
    try {
      const [patients, appointments, prescriptions, diagnoses, doctors, summary, trends] = await Promise.all([
        api.getPatients(token),
        api.getAppointments(token),
        api.getPrescriptions(token),
        api.getDiagnoses(token),
        api.getDoctors(token).catch(() => []),
        api.getSummary(token),
        api.getTrends(token),
      ]);
      const users = user?.role === "admin" ? await api.getUsers(token).catch(() => []) : [];
      setState({ patients, appointments, prescriptions, diagnoses, doctors, users, summary, trends });
      setAppointmentForm((form) => ({ ...form, patient: form.patient || patients[0]?._id || "", doctor: form.doctor || doctors[0]?._id || "" }));
      setRxForm((form) => ({ ...form, patient: form.patient || patients[0]?._id || "" }));
      setAiForm((form) => ({ ...form, patient: form.patient || patients[0]?._id || "" }));
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  async function handleLogin(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const data = await api.login(login);
      localStorage.setItem("clinicToken", data.token);
      localStorage.setItem("clinicUser", JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleSignup(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const data = await api.register(signup);
      localStorage.setItem("clinicToken", data.token);
      localStorage.setItem("clinicUser", JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  function logout() {
    localStorage.removeItem("clinicToken");
    localStorage.removeItem("clinicUser");
    setToken("");
    setUser(null);
  }

  async function createOrUpdatePatient(event) {
    event.preventDefault();
    const successMsg = editingPatientId ? "Patient updated" : "Patient saved";
    setBusy(true);
    setMessage("");
    try {
      if (editingPatientId) {
        await api.updatePatient(token, editingPatientId, patientForm);
      } else {
        await api.createPatient(token, patientForm);
      }
      setMessage(successMsg);
      await loadData();
      setEditingPatientId("");
      setPatientForm(emptyPatientForm);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function createStaff(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      await api.createStaff(token, staffForm);
      setMessage("Staff account created");
      await loadData();
      setStaffForm({ name: "", email: "", password: "password123", role: "doctor", subscriptionPlan: "pro" });
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function bookAppointment(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      await api.createAppointment(token, appointmentForm);
      setMessage("Appointment booked");
      await loadData();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function createPrescription(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      await api.createPrescription(token, rxForm);
      setMessage("Prescription created with patient explanation");
      await loadData();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function runAi(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      await api.runSymptomChecker(token, aiForm);
      setMessage("AI symptom checker completed");
      await loadData();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function updateAppointmentStatus(id, status) {
    setBusy(true);
    setMessage("");
    try {
      await api.updateAppointmentStatus(token, id, status);
      setMessage("Appointment updated");
      await loadData();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  function downloadPrescription(id) {
    window.open(api.getPrescriptionPdfUrl(id, token), "_blank");
  }

  return (
    <ClinicContext.Provider
      value={{
        token,
        setToken,
        user,
        setUser,
        view,
        setView,
        state,
        busy,
        message,
        setMessage,
        authMode,
        setAuthMode,
        login,
        setLogin,
        signup,
        setSignup,
        patientForm,
        setPatientForm,
        editingPatientId,
        setEditingPatientId,
        staffForm,
        setStaffForm,
        appointmentForm,
        setAppointmentForm,
        rxForm,
        setRxForm,
        aiForm,
        setAiForm,
        loadData,
        handleLogin,
        handleSignup,
        logout,
        createOrUpdatePatient,
        createStaff,
        bookAppointment,
        createPrescription,
        runAi,
        updateAppointmentStatus,
        downloadPrescription,
      }}
    >
      {children}
    </ClinicContext.Provider>
  );
}

export function useClinic() {
  return useContext(ClinicContext);
}
