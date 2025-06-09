export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export const getAuthHeaders = () => {
  const userToken = localStorage.getItem("authToken");
  const adminToken = localStorage.getItem("adminToken");
  const token = adminToken || userToken; // Prefer admin token if both exist
  const headers = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
};
