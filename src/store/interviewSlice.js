import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  domain: null, // { id, label }
  difficulty: null, // 'easy' | 'medium' | 'hard'
  questions: [], // [{ id, prompt }]
  currentIndex: 0,
  answers: {}, // { [questionId]: string }
  result: null, // populated after submission
};

const interviewSlice = createSlice({
  name: "interview",
  initialState,
  reducers: {
    startSession: (state, action) => {
      const { domain, difficulty, questions } = action.payload;
      state.domain = domain;
      state.difficulty = difficulty;
      state.questions = questions;
      state.currentIndex = 0;
      state.answers = {};
      state.result = null;
    },
    saveAnswer: (state, action) => {
      const { questionId, answer } = action.payload;
      state.answers[questionId] = answer;
    },
    goToQuestion: (state, action) => {
      state.currentIndex = action.payload;
    },
    setResult: (state, action) => {
      state.result = action.payload;
    },
    resetSession: () => initialState,
  },
});

export const { startSession, saveAnswer, goToQuestion, setResult, resetSession } =
  interviewSlice.actions;
export default interviewSlice.reducer;
