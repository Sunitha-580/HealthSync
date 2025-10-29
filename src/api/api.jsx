// Axios base URL configuration

import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("healthSync_token"); // Fixed token key
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Add response interceptor for better error handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem("healthSync_token");
      localStorage.removeItem("healthSync_user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default API;
