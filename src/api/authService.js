import axiosInstance from "./axiosInstance";

// Demo fallback so the frontend is fully usable before a real backend
// exists. Replace with a thrown error once /auth/login is live.
async function mockLogin(email) {
  await new Promise((r) => setTimeout(r, 700));
  return {
    token: "demo-token-" + Date.now(),
    user: {
      name: email.split("@")[0] || "Student",
      email,
      role: 1,
    },
  };
}

export async function loginRequest({ email, password }) {
  try {
    const { data } = await axiosInstance.post("/auth/login", { email, password });
    return data;
  } catch (err) {
    // Backend not reachable yet — fall back to demo auth so the UI works.
    if (err.code === "ERR_NETWORK" || !err.response) {
      return mockLogin(email);
    }
    throw err;
  }
}

export async function registerRequest(payload) {
  try {
    const { data } = await axiosInstance.post("/auth/register", payload);
    return data;
  } catch (err) {
    if (err.code === "ERR_NETWORK" || !err.response) {
      return mockLogin(payload.email);
    }
    throw err;
  }
}
