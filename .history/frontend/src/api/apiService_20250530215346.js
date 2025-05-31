import { API_BASE_URL } from "./config";

const getAuthHeaders = () => {
  const token = localStorage.getItem("authToken");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

const handleResponse = async (response) => {
  if (!response.ok) {
    // Check if the response is JSON before trying to parse it
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      const error = await response.json();
      console.error("API Error:", error);
      throw new Error(error.message || "Something went wrong");
    } else {
      const textResponse = await response.text();
      console.error("Non-JSON API Error Response:", textResponse); // Log non-JSON error
      throw new Error(
        `Server returned non-JSON response (Status: ${response.status})`
      );
    }
  }
  // Check if the response is JSON before trying to parse it
  const contentType = response.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    const data = await response.json();
    console.log("API Response:", data);
    return data;
  } else {
    const textResponse = await response.text();
    console.log("Non-JSON API Success Response:", textResponse); // Log non-JSON success
    return textResponse; // Return text if not JSON
  }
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

  async checkAuth() {
    try {
      console.log("Checking authentication status...");
      const token = localStorage.getItem("authToken");

      if (!token) {
        console.log("No token found in localStorage");
        return { isAuthenticated: false, user: null };
      }

      const response = await fetch(`${API_BASE_URL}/auth/check`, {
        method: "GET",
        headers: getAuthHeaders(),
        credentials: "include",
      });

      if (response.status === 401 || response.status === 403) {
        console.log("Auth check failed with status:", response.status);
        localStorage.removeItem("authToken");
        return { isAuthenticated: false, user: null };
      }

      const data = await handleResponse(response);
      return data;
    } catch (error) {
      console.error("checkAuth request failed:", error);
      localStorage.removeItem("authToken");
      return { isAuthenticated: false, user: null, error: error.message };
    }
  },
};
