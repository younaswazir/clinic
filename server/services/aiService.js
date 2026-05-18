function fallbackSymptomAnalysis({ symptoms, age, gender, history }) {
  const text = `${symptoms} ${history || ""}`.toLowerCase();
  const high = ["chest pain", "shortness of breath", "unconscious", "severe bleeding"];
  const chronic = ["diabetes", "hypertension", "asthma", "kidney"];
  const infection = ["fever", "cough", "throat", "infection", "burning"];
  const riskLevel = high.some((word) => text.includes(word))
    ? "high"
    : chronic.some((word) => text.includes(word))
      ? "medium"
      : "low";

  return {
    possibleConditions: infection.some((word) => text.includes(word))
      ? ["Viral infection", "Seasonal flu", "Respiratory tract irritation"]
      : ["Needs clinical examination", "General medical evaluation"],
    suggestedTests: riskLevel === "high" ? ["Urgent vitals check", "ECG or emergency screening"] : ["CBC", "Clinical examination"],
    riskLevel,
    aiResponse: `Fallback analysis for a ${age || "unknown age"} ${gender || "patient"}: symptoms suggest ${riskLevel} risk. Review vitals, history, allergies, and medication interactions before final diagnosis.`,
    source: "fallback",
  };
}

async function callOpenAI(prompt) {
  if (!process.env.OPENAI_API_KEY) return null;
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.2,
    }),
  });
  if (!response.ok) throw new Error("OpenAI request failed");
  const data = await response.json();
  return data.choices?.[0]?.message?.content;
}

async function smartSymptomChecker(input) {
  const prompt = `Return compact JSON with possibleConditions array, suggestedTests array, riskLevel low/medium/high, and patientFriendlySummary. Symptoms: ${input.symptoms}. Age: ${input.age}. Gender: ${input.gender}. History: ${input.history || "none"}.`;
  try {
    const content = await callOpenAI(prompt);
    if (!content) return fallbackSymptomAnalysis(input);
    const parsed = JSON.parse(content.replace(/```json|```/g, "").trim());
    return {
      possibleConditions: parsed.possibleConditions || [],
      suggestedTests: parsed.suggestedTests || [],
      riskLevel: parsed.riskLevel || "low",
      aiResponse: parsed.patientFriendlySummary || content,
      source: "openai",
    };
  } catch (error) {
    return fallbackSymptomAnalysis(input);
  }
}

async function explainPrescription({ diagnosis, medicines, language = "English" }) {
  const medList = medicines.map((item) => `${item.name} ${item.dosage}`).join(", ");
  const fallback = {
    explanation: `This prescription is for ${diagnosis}. Take medicines exactly as directed and contact the clinic if symptoms worsen.`,
    lifestyleAdvice: "Rest, drink enough water, complete the medicine course, and follow up if there is no improvement.",
    source: "fallback",
  };
  try {
    const content = await callOpenAI(`Explain this prescription in simple ${language}: diagnosis ${diagnosis}, medicines ${medList}. Include lifestyle and preventive advice.`);
    if (!content) return fallback;
    return { explanation: content, lifestyleAdvice: "Follow the care advice and doctor instructions.", source: "openai" };
  } catch (error) {
    return fallback;
  }
}

module.exports = { smartSymptomChecker, explainPrescription, fallbackSymptomAnalysis };
