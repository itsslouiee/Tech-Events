const axios = require("axios");

// Create the api instance with default config
const api = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Create a separate instance for public endpoints that don't need auth
const publicApi = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: false, // No credentials needed for public endpoints
  headers: {
    "Content-Type": "application/json",
  },
});

// Add a request interceptor to include the token for authenticated requests
api.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem("authToken") ||
      localStorage.getItem("token") ||
      localStorage.getItem("jwt");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Public organizer profile functions
const getPublicOrganizerProfile = async (organizerId) => {
  try {
    console.log(`Fetching public organizer profile for ID: ${organizerId}`);
    const response = await publicApi.get(`/public/organizer/${organizerId}`);
    return response.data;
  } catch (error) {
    console.error("Error in getPublicOrganizerProfile:", {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
    });
    throw error;
  }
};

const getPublicOrganizerAbout = async (organizerId) => {
  try {
    console.log(`Fetching public organizer about for ID: ${organizerId}`);
    const response = await publicApi.get(
      `/public/organizer/${organizerId}/about`
    );
    return response.data;
  } catch (error) {
    console.error("Error in getPublicOrganizerAbout:", {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
    });
    throw error;
  }
};

// Add a new function specifically for public events
const getPublicEvents = async (organizerId) => {
  try {
    console.log(`Fetching public events for organizer ID: ${organizerId}`);
    const response = await publicApi.get(
      `/public/organizer/${organizerId}/events`
    );
    console.log("Complete events data:", response.data);
    // The response should be in the format { success: true, data: { organizerInfo: {...}, events: [...] }}
    return {
      success: true,
      data: response.data?.data?.events || [],
    };
  } catch (error) {
    console.error("Error in getPublicEvents:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
    });
    // Return empty array instead of throwing to prevent UI breakage
    return { success: true, data: [] };
  }
};

// Remove the duplicate getPublicOrganizerAbout function since we already have it above

// Existing authenticated service functions
const getOrganizerProfile = async () => {
  try {
    console.log("Fetching organizer profile...");
    const response = await api.get("/organizer/profile");
    return response.data;
  } catch (error) {
    console.error("Error in getOrganizerProfile:", {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
    });
    throw error;
  }
};

const updateOrganizerProfile = async (profileData) => {
  try {
    // Get the endpoint based on the data being updated
    let endpoint = "/organizer/edit/intro";

    // Check if we're updating about section
    if (
      profileData.description ||
      profileData.website ||
      profileData.contacts ||
      profileData.socialMedia
    ) {
      endpoint = "/organizer/edit/about";
      const formData = new FormData();
      formData.append("logo", profileData.logo);
      const response = await api.put(endpoint, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    }

    // For regular profile updates (intro or about)
    const response = await api.put(endpoint, profileData);
    return response.data;
  } catch (error) {
    console.error("Error updating organizer profile:", {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
    });
    throw error;
  }
};

const updateOrganizerLogo = async (formData) => {
  try {
    // Clear the default headers for this request
    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    };

    // Get the token from localStorage
    const token =
      localStorage.getItem("authToken") ||
      localStorage.getItem("token") ||
      localStorage.getItem("jwt");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    const response = await api.put("/organizer/edit/logo", formData, config);
    return response.data;
  } catch (error) {
    console.error("Error updating organizer logo:", error);
    throw error;
  }
};

const changePassword = async (currentPassword, newPassword) => {
  try {
    const response = await api.put("/organizer/changepassword", {
      currentPassword,
      newPassword,
    });
    return response.data;
  } catch (error) {
    console.error("Error changing password:", error);
    throw error;
  }
};

const logout = async () => {
  try {
    // Make API call to logout endpoint first (while we still have the token)
    const response = await api.post("/organizer/logout");

    // Clear the token from localStorage after successful API call
    localStorage.removeItem("authToken");

    return response.data;
  } catch (error) {
    // Even if the API call fails, we still want to clear the token
    localStorage.removeItem("authToken");
    console.error("Error during logout:", error);
    throw error;
  }
};

const getOrganizerEvents = async (organizerId) => {
  try {
    // If organizerId is provided, use public endpoint
    if (organizerId) {
      const response = await api.get(
        `/organizer/public/organizer/${organizerId}/events`
      );
      return response.data;
    }
    // Otherwise, use authenticated endpoint
    const response = await api.get("/organizer/events");
    return response.data;
  } catch (error) {
    console.error("Error fetching organizer events:", error);
    throw error;
  }
};

// Remove the duplicate getPublicEvents function since we already have it above

// Single export block
module.exports = {
  getOrganizerProfile,
  getPublicOrganizerProfile,
  getPublicOrganizerAbout,
  getPublicEvents,
  updateOrganizerProfile,
  updateOrganizerLogo,
  changePassword,
  logout,
  getOrganizerEvents,
};
