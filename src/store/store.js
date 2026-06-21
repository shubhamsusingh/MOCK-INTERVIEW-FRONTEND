import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice";
import authReducer from "./authSlice";
import interviewReducer from "./interviewSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    auth: authReducer,
    interview: interviewReducer,
  },
});
