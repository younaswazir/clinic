const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const demoUsers = [
  ["Admin", "admin@clinic.test"],
  ["Doctor", "doctor@clinic.test"],
  ["Reception", "reception@clinic.test"],
  ["Patient", "patient@clinic.test"],
];

export async function request(token, path, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });
  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json") ? await res.json() : await res.blob();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

export const api = {
  login: (body) => request(null, "/auth/login", { method: "POST", body: JSON.stringify(body) }),
  register: (body) => request(null, "/auth/register", { method: "POST", body: JSON.stringify(body) }),
  
  getPatients: (token) => request(token, "/patients"),
  createPatient: (token, body) => request(token, "/patients", { method: "POST", body: JSON.stringify(body) }),
  updatePatient: (token, id, body) => request(token, `/patients/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  
  getAppointments: (token) => request(token, "/appointments"),
  createAppointment: (token, body) => request(token, "/appointments", { method: "POST", body: JSON.stringify(body) }),
  updateAppointmentStatus: (token, id, status) => request(token, `/appointments/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }),
  
  getPrescriptions: (token) => request(token, "/prescriptions"),
  createPrescription: (token, body) => request(token, "/prescriptions", { method: "POST", body: JSON.stringify(body) }),
  
  getDiagnoses: (token) => request(token, "/diagnoses"),
  runSymptomChecker: (token, body) => request(token, "/diagnoses/symptom-checker", { method: "POST", body: JSON.stringify(body) }),
  
  getDoctors: (token) => request(token, "/users?role=doctor"),
  getUsers: (token) => request(token, "/users"),
  createStaff: (token, body) => request(token, "/users", { method: "POST", body: JSON.stringify(body) }),
  
  getSummary: (token) => request(token, "/analytics/summary"),
  getTrends: (token) => request(token, "/analytics/trends"),
  
  getPrescriptionPdfUrl: (id, token) => `${API_URL}/prescriptions/${id}/pdf?token=${token}`,
};
