// Service for communicating with LLM APIs directly from the frontend.
// Saves configuration in localStorage and allows testing connection.

export const DEFAULT_SETTINGS = {
  provider: "mock",
  geminiKey: "",
  geminiModel: "gemini-1.5-flash",
  groqKey: "",
  groqModel: "llama3-8b-8192",
  ollamaUrl: "http://localhost:11434",
  ollamaModel: "llama3",
};

// Read whatever is currently set in environment variables (.env)
function getEnvSettings() {
  return {
    provider: import.meta.env.VITE_API_PROVIDER || "",
    geminiKey: import.meta.env.VITE_GEMINI_API_KEY || "",
    geminiModel: import.meta.env.VITE_GEMINI_MODEL || "",
    groqKey: import.meta.env.VITE_GROQ_API_KEY || "",
    groqModel: import.meta.env.VITE_GROQ_MODEL || "",
    ollamaUrl: import.meta.env.VITE_OLLAMA_URL || "",
    ollamaModel: import.meta.env.VITE_OLLAMA_MODEL || "",
  };
}

export function getLlmSettings() {
  // Start with hardcoded defaults
  let settings = { ...DEFAULT_SETTINGS };

  // Layer 1: apply localStorage settings (if any)
  try {
    const saved = localStorage.getItem("mockiq_llm_settings");
    if (saved) {
      const parsed = JSON.parse(saved);
      settings = { ...settings, ...parsed };
    }
  } catch (e) {
    console.error("Error reading LLM settings from localStorage:", e);
  }

  // Layer 2: env vars ALWAYS override — so setting VITE_GEMINI_API_KEY in .env
  // immediately activates Gemini even if localStorage still says "mock"
  const env = getEnvSettings();
  if (env.provider) settings.provider = env.provider;
  if (env.geminiKey) settings.geminiKey = env.geminiKey;
  if (env.geminiModel) settings.geminiModel = env.geminiModel;
  if (env.groqKey) settings.groqKey = env.groqKey;
  if (env.groqModel) settings.groqModel = env.groqModel;
  if (env.ollamaUrl) settings.ollamaUrl = env.ollamaUrl;
  if (env.ollamaModel) settings.ollamaModel = env.ollamaModel;

  return settings;
}

export function saveLlmSettings(settings) {
  try {
    localStorage.setItem("mockiq_llm_settings", JSON.stringify(settings));
    return true;
  } catch (e) {
    console.error("Error saving LLM settings:", e);
    return false;
  }
}


function parseLLMJson(text) {
  let cleaned = text.trim();
  // Remove markdown JSON code blocks if present
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```json\s*/i, "").replace(/```$/, "").trim();
  }
  return JSON.parse(cleaned);
}

async function callGemini(apiKey, model, prompt, isJson = false) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }]
        }
      ],
      generationConfig: isJson ? { responseMimeType: "application/json" } : undefined,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API error: ${response.status} - ${errText}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Empty response from Gemini API");
  return text;
}

async function callGroq(apiKey, model, prompt, isJson = false) {
  const url = "https://api.groq.com/openai/v1/chat/completions";
  const body = {
    model,
    messages: [{ role: "user", content: prompt }],
  };
  if (isJson) {
    body.response_format = { type: "json_object" };
  }

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Groq API error: ${response.status} - ${errText}`);
  }

  const data = await response.json();
  const text = data.choices?.[0]?.message?.content;
  if (!text) throw new Error("Empty response from Groq API");
  return text;
}

async function callOllama(baseUrl, model, prompt, isJson = false) {
  const url = `${baseUrl.replace(/\/$/, "")}/v1/chat/completions`;
  const body = {
    model,
    messages: [{ role: "user", content: prompt }],
  };
  if (isJson) {
    body.response_format = { type: "json_object" };
  }

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Ollama API error: ${response.status} - ${errText}`);
  }

  const data = await response.json();
  const text = data.choices?.[0]?.message?.content;
  if (!text) throw new Error("Empty response from Ollama API");
  return text;
}

export async function testLlmConnection(settings) {
  const { provider, geminiKey, geminiModel, groqKey, groqModel, ollamaUrl, ollamaModel } = settings;
  const prompt = "Reply with exactly the JSON: {\"status\": \"OK\"}";
  
  if (provider === "gemini") {
    if (!geminiKey) throw new Error("Gemini API Key is required.");
    const res = await callGemini(geminiKey, geminiModel, prompt, true);
    const parsed = parseLLMJson(res);
    if (parsed.status !== "OK") throw new Error("Invalid response content");
  } else if (provider === "groq") {
    if (!groqKey) throw new Error("Groq API Key is required.");
    const res = await callGroq(groqKey, groqModel, prompt, true);
    const parsed = parseLLMJson(res);
    if (parsed.status !== "OK") throw new Error("Invalid response content");
  } else if (provider === "ollama") {
    if (!ollamaUrl) throw new Error("Ollama URL is required.");
    const res = await callOllama(ollamaUrl, ollamaModel, prompt, true);
    const parsed = parseLLMJson(res);
    if (parsed.status !== "OK") throw new Error("Invalid response content");
  } else {
    // Mock sleep
    await new Promise((r) => setTimeout(r, 600));
  }
  return true;
}

export async function generateQuestionsLlm({ domainId, domainLabel, difficultyId, difficultyLabel, count = 3 }) {
  const settings = getLlmSettings();
  const { provider, geminiKey, geminiModel, groqKey, groqModel, ollamaUrl, ollamaModel } = settings;

  if (provider === "mock") {
    throw new Error("Mock provider selected; skipping LLM service.");
  }

  const prompt = `You are a professional software engineering interviewer. 
Generate exactly ${count} distinct and highly realistic interview questions for a candidate practicing "${domainLabel}" at a "${difficultyLabel}" difficulty level.

CRITICAL: Return ONLY a valid JSON object matching this schema. Do not include markdown code block syntax (like \`\`\`json) or any conversational text.
{
  "questions": [
    {
      "id": "string (unique ID like '${domainId}-${difficultyId}-1', '${domainId}-${difficultyId}-2')",
      "prompt": "string (the actual question prompt)"
    }
  ]
}

Ensure the questions are distinct, practical, and highly relevant to the "${domainLabel}" domain.`;

  let responseText = "";

  if (provider === "gemini") {
    if (!geminiKey) throw new Error("Gemini API Key is missing.");
    responseText = await callGemini(geminiKey, geminiModel, prompt, true);
  } else if (provider === "groq") {
    if (!groqKey) throw new Error("Groq API Key is missing.");
    responseText = await callGroq(groqKey, groqModel, prompt, true);
  } else if (provider === "ollama") {
    if (!ollamaUrl) throw new Error("Ollama URL is missing.");
    responseText = await callOllama(ollamaUrl, ollamaModel, prompt, true);
  } else {
    throw new Error(`Unsupported LLM provider: ${provider}`);
  }

  try {
    const parsed = parseLLMJson(responseText);
    if (Array.isArray(parsed.questions) && parsed.questions.length > 0) {
      return parsed.questions;
    }
    throw new Error("Invalid questions array in LLM response");
  } catch (err) {
    console.error("Failed to parse LLM generated questions. Raw response:", responseText, err);
    throw err;
  }
}

export async function evaluateAnswerLlm({ question, answer }) {
  const settings = getLlmSettings();
  const { provider, geminiKey, geminiModel, groqKey, groqModel, ollamaUrl, ollamaModel } = settings;

  if (provider === "mock") {
    throw new Error("Mock provider selected; skipping LLM service.");
  }

  const prompt = `You are a professional technical interviewer.
Evaluate the candidate's response to the interview question below.

Question: "${question.prompt}"
Candidate's Answer: "${answer}"

CRITICAL: Evaluate the answer objectively and provide constructive, detailed feedback. 
Return ONLY a valid JSON object matching this schema. Do not include markdown code block syntax (like \`\`\`json) or any conversational text.
{
  "score": number (integer between 0 and 100),
  "whatWasCorrect": "string (1-2 sentences highlighting what was correct or good about their answer. Be specific.)",
  "whatWasMissing": "string (1-2 sentences constructive feedback on what was missing, incorrect, or how they can improve their answer.)",
  "idealAnswer": "string (A concise, 1-2 sentence example of an ideal answer covering key technical points, complexity, or examples.)"
}

Provide realistic scoring (be standard/rigorous but encouraging).`;

  let responseText = "";

  if (provider === "gemini") {
    if (!geminiKey) throw new Error("Gemini API Key is missing.");
    responseText = await callGemini(geminiKey, geminiModel, prompt, true);
  } else if (provider === "groq") {
    if (!groqKey) throw new Error("Groq API Key is missing.");
    responseText = await callGroq(groqKey, groqModel, prompt, true);
  } else if (provider === "ollama") {
    if (!ollamaUrl) throw new Error("Ollama URL is missing.");
    responseText = await callOllama(ollamaUrl, ollamaModel, prompt, true);
  } else {
    throw new Error(`Unsupported LLM provider: ${provider}`);
  }

  try {
    const parsed = parseLLMJson(responseText);
    return {
      questionId: question.id,
      prompt: question.prompt,
      answer: answer,
      score: typeof parsed.score === "number" ? Math.min(Math.max(parsed.score, 0), 100) : 50,
      whatWasCorrect: parsed.whatWasCorrect || "You provided a structured answer to the prompt.",
      whatWasMissing: parsed.whatWasMissing || "You could elaborate further on trade-offs and edge cases.",
      idealAnswer: parsed.idealAnswer || "An ideal answer explains the core concepts clearly with structural clarity.",
    };
  } catch (err) {
    console.error("Failed to parse LLM evaluation. Raw response:", responseText, err);
    throw err;
  }
}
