import { API_BASE_URL } from "./config";

// Function to get authentication headers
const getAuthHeaders = () => {
  const token = localStorage.getItem("authToken");
  const headers = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
};

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json();
    console.error("API Error:", error);
    throw new Error(error.message || "Something went wrong");
  }
  const data = await response.json();
  console.log("API Response:", data);
  return data;
};

export const apiService = {
  async get(endpoint) {
    try {
      console.log("Making GET request to:", `${API_BASE_URL}${endpoint}`);
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "GET",
        headers: getAuthHeaders(),
        credentials: "include",
      });

      return handleResponse(response);
    } catch (error) {
      console.error("GET request failed:", error);
      throw error;
    }
  },

  async post(endpoint, data) {
    try {
      console.log("Making POST request to:", `${API_BASE_URL}${endpoint}`);
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: getAuthHeaders(),
        credentials: "include",
        body: JSON.stringify(data),
      });
      return handleResponse(response);
    } catch (error) {
      console.error("POST request failed:", error);
      throw error;
    }
  },

  async put(endpoint, data) {
    try {
      console.log("Making PUT request to:", `${API_BASE_URL}${endpoint}`);
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "PUT",
        headers: getAuthHeaders(),
        credentials: "include",
        body: JSON.stringify(data),
      });
      return handleResponse(response);
    } catch (error) {
      console.error("PUT request failed:", error);
      throw error;
    }
  },

  async delete(endpoint) {
    try {
      console.log("Making DELETE request to:", `${API_BASE_URL}${endpoint}`);
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
        credentials: "include",
      });
      return handleResponse(response);
    } catch (error) {
      console.error("DELETE request failed:", error);
      throw error;
    }
  },
};
