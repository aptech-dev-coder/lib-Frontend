import axios from "axios";

const api = axios.create({
  baseURL: "https://lib-backend-theta.vercel.app/api/v1",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  if (config.data instanceof FormData && config.headers) {
    delete config.headers["Content-Type"];
  }
  return config;
});

export default api;
