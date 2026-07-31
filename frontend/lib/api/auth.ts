import axios from "axios";
import type { AuthResponse, LoginInput, RegisterInput } from "@/types/auth";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1",
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.data) return Promise.reject(error.response.data);
    return Promise.reject({ message: error.message || "Network error" });
  },
);

export async function registerUser(data: RegisterInput) {
  const res = await api.post<AuthResponse>("/auth/register", data);
  return res.data;
}

export async function loginUser(data: LoginInput) {
  const res = await api.post<AuthResponse>("/auth/login", data);
  return res.data;
}

export async function refreshSession() {
  const res = await api.post<AuthResponse>("/auth/refresh");
  return res.data;
}

export async function logoutUser() {
  await api.post("/auth/logout");
}

export async function logoutAllDevices(accessToken: string) {
  await api.post("/auth/logout-all", null, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
}

export default api;
