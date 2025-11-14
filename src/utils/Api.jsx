import axios from "axios";

// Use Vite env variable when available (VITE_API_BASE), otherwise fall back to production URL
const baseURL = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000/api";

const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});

// Attach token automatically from localStorage
api.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem("accessToken"); // Changed from "token" to "accessToken"
    if (token) config.headers.Authorization = `Bearer ${token}`;
  } catch (e) {
    // ignore when localStorage not available
  }
  return config;
});

// Global response handler (optional): handle 401 by clearing expired tokens
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401) {
      try {
        localStorage.removeItem("accessToken"); // Changed from "token" to "accessToken"
        localStorage.removeItem("refreshToken");
      } catch (e) {}
      // Optionally redirect to login here if desired
      // window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default api;

export const getPost = () => {
  return api.get("/branches/");
};