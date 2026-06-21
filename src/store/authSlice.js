import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: localStorage.getItem("mi_token") || null,
  user: JSON.parse(localStorage.getItem("mi_user") || "null"),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      const { token, user } = action.payload;
      state.token = token;
      state.user = user;
      localStorage.setItem("mi_token", token);
      localStorage.setItem("mi_user", JSON.stringify(user));
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem("mi_token");
      localStorage.removeItem("mi_user");
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
