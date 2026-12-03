import axios from "axios";

// In production, /api is proxied to the Express backend by client/vercel.json.
// Keeping requests same-origin makes the session cookie first-party and avoids
// cross-site cookie blocking (vercel.app is on the Public Suffix List).
const baseURL = import.meta.env.PROD
  ? "/api"
  : import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
