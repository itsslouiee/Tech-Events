// import React, { createContext, useState, useEffect, useContext } from "react";
import { apiService } from "../api/apiService";

// Create the Auth Context
const AuthContext = createContext(null);

// Create a provider component
export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null); // 'user' or 'admin'
  const [loading, setLoading] = useState(true);

  // Check if token is expired (24 hours)
  const isTokenExpired = () => {
    const loginTime = localStorage.getItem("loginTime");
    if (!loginTime) return true;

    const now = new Date().getTime();
    const loginTimestamp = parseInt(loginTime);
    const twentyFourHours = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

    return now - loginTimestamp > twentyFourHours;
  };

  // Clear all auth data
  const clearAuthData = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userData");
    localStorage.removeItem("userType");
    localStorage.removeItem("loginTime");
    setIsAuthenticated(false);
    setUser(null);
    setUserType(null);
  };

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const userData = localStorage.getItem("userData");
        const storedUserType = localStorage.getItem("userType");

        // Check if we have stored auth data
        if (!token || !userData || !storedUserType) {
          setLoading(false);
          return;
        }

        // Check if token is expired
        if (isTokenExpired()) {
          console.log("Token expired, clearing auth data");
          clearAuthData();
          setLoading(false);
          return;
        }

        // Try to verify with backend
        try {
          const data = await apiService.checkAuth();
          if (data && data.isAuthenticated) {
            setIsAuthenticated(true);
            setUser(JSON.parse(userData));
            setUserType(storedUserType);
          } else {
            clearAuthData();
          }
        } catch (apiError) {
          // If API call fails but we have valid local data (not expired), keep user logged in
          console.warn(
            "API auth check failed, but token not expired. Keeping user logged in:",
            apiError
          );
          setIsAuthenticated(true);
          setUser(JSON.parse(userData));
          setUserType(storedUserType);
        }
      } catch (error) {
        console.error("Authentication check failed:", error);
        clearAuthData();
      } finally {
        setLoading(false);
      }
    };

    verifyAuth();
  }, []);

  // Function to call after successful login
  const login = (userData, type = "user") => {
    const now = new Date().getTime();

    // Store auth data with timestamp
    localStorage.setItem("authToken", userData.token || "authenticated");
    localStorage.setItem("userData", JSON.stringify(userData));
    localStorage.setItem("userType", type);
    localStorage.setItem("loginTime", now.toString());

    // Update state
    setIsAuthenticated(true);
    setUser(userData);
    setUserType(type);
    setLoading(false);
  };

  // Logout function
  const logout = () => {
    clearAuthData();
  };

  // Check if user is admin
  const isAdmin = () => {
    return userType === "admin";
  };

  // Check if user is regular user
  const isUser = () => {
    return userType === "user";
  };

  // Provide the state and any auth functions through the context
  const contextValue = {
    isAuthenticated,
    user,
    userType,
    loading,
    login,
    logout,
    isAdmin,
    isUser,
    clearAuthData,
  };

  // Render children only after loading is complete
  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontSize: "18px",
        }}
      >
        Loading authentication...
      </div>
    );
  }

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

// Custom hook to use the Auth Context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthContext;
