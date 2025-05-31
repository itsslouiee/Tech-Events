export const API_BASE_URL = "http://localhost:5000";

export const getAuthHeaders = () => {
  const token = localStorage.getItem("authToken"); // Assuming token is stored as 'authToken'
  const headers = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
};
