import React, { createContext, useState, useEffect, useContext } from "react";
import { apiService } from "../api/apiService"; // Import your apiService

// Create the Auth Context
const AuthContext = createContext(null);

// Create a provider component
export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Function to verify authentication status
  const verifyAuth = async () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) {
        setIsAuthenticated(false);
        setUser(null);
        setLoading(false);
        return;
      }

      const data = await apiService.checkAuth();
      if (data && data.isAuthenticated) {
        setIsAuthenticated(true);
        setUser(data.user);
      } else {
        // If checkAuth fails, clear everything
        setIsAuthenticated(false);
        setUser(null);
        localStorage.removeItem("authToken");
      }
    } catch (error) {
      console.error("Authentication check failed:", error);
      setIsAuthenticated(false);
      setUser(null);
      localStorage.removeItem("authToken");
    } finally {
      setLoading(false);
    }
  };

  // Initial auth check
  useEffect(() => {
    verifyAuth();
  }, []);

  // Function to handle login
  const login = (userData, token) => {
    if (token) {
      localStorage.setItem("authToken", token);
    }
    setIsAuthenticated(true);
    setUser(userData);
    setLoading(false);
  };

  // Function to handle logout
  const logout = () => {
    localStorage.removeItem("authToken");
    setIsAuthenticated(false);
    setUser(null);
  };

  // Provide the state and any auth functions through the context
  const contextValue = {
    isAuthenticated,
    user,
    loading,
    login,
    logout,
    verifyAuth, // Expose verifyAuth for manual re-verification if needed
  };

  // Render children only after loading is complete
  if (loading) {
    return <div>Loading authentication...</div>; // Or a better loading indicator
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
