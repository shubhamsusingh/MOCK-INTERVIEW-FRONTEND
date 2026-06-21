import axiosInstance from "./axiosInstance";
import { DOMAINS, DIFFICULTIES, getMockQuestions, getMockFeedback, MOCK_HISTORY } from "./mockData";
import { getLlmSettings, generateQuestionsLlm, evaluateAnswerLlm } from "./llmService";

const isOffline = (err) => err.code === "ERR_NETWORK" || !err.response;

export async function fetchDomains() {
  try {
    const { data } = await axiosInstance.get("/domains");
    return data;
  } catch (err) {
    if (isOffline(err)) {
      await new Promise((r) => setTimeout(r, 500));
      return DOMAINS;
    }
    throw err;
  }
}

export async function fetchDifficulties() {
  try {
    const { data } = await axiosInstance.get("/difficulties");
    return data;
  } catch (err) {
    if (isOffline(err)) {
      await new Promise((r) => setTimeout(r, 300));
      return DIFFICULTIES;
    }
    throw err;
  }
}

export async function fetchQuestions({ domainId, difficultyId, count = 3 }) {
  // Use configured LLM if provider is not "mock"
  const settings = getLlmSettings();
  if (settings.provider !== "mock") {
    try {
      const domainLabel = DOMAINS.find((d) => d.id === domainId)?.label || domainId;
      const difficultyLabel = DIFFICULTIES.find((df) => df.id === difficultyId)?.label || difficultyId;
      
      const questions = await generateQuestionsLlm({
        domainId,
        domainLabel,
        difficultyId,
        difficultyLabel,
        count,
      });
      return questions;
    } catch (err) {
      console.warn("LLM Question generation failed, falling back to mock/backend questions:", err);
    }
  }

  try {
    const { data } = await axiosInstance.post("/interview/questions", {
      domainId,
      difficultyId,
      count,
    });
    return data;
  } catch (err) {
    if (isOffline(err)) {
      await new Promise((r) => setTimeout(r, 900));
      return getMockQuestions(domainId, difficultyId, count);
    }
    throw err;
  }
}

export async function submitAnswer({ question, answer }) {
  // Use configured LLM if provider is not "mock"
  const settings = getLlmSettings();
  if (settings.provider !== "mock") {
    try {
      const feedback = await evaluateAnswerLlm({ question, answer });
      return feedback;
    } catch (err) {
      console.warn("LLM feedback evaluation failed, falling back to mock/backend feedback:", err);
    }
  }

  try {
    const { data } = await axiosInstance.post("/interview/evaluate", {
      questionId: question.id,
      prompt: question.prompt,
      answer,
    });
    return data;
  } catch (err) {
    if (isOffline(err)) {
      await new Promise((r) => setTimeout(r, 1100));
      return getMockFeedback(question, answer);
    }
    throw err;
  }
}

export async function fetchHistory() {
  try {
    const { data } = await axiosInstance.get("/interview/history");
    return data;
  } catch (err) {
    if (isOffline(err)) {
      await new Promise((r) => setTimeout(r, 600));
      return MOCK_HISTORY;
    }
    throw err;
  }
}
