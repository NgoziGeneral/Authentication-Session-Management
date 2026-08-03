import api from "./api";

export async function register(data: {
  username: string;
  email: string;
  password: string;
}) {
  const response = await api.post("/auth/register", data);
  return response.data;
}

export async function login(data: {
  email: string;
  password: string;
  rememberMe: boolean;
}) {
  const response = await api.post("/auth/login", data);
  return response.data;
}

export async function getCurrentUser() {
  const response = await api.get("/auth/me");
  return response.data;
}

export async function logout() {
  const response = await api.post("/auth/logout");
  return response.data;
}