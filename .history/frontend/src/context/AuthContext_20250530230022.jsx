import React, { createContext, useState, useEffect, useContext } from "react";
import { apiService } from "../api/apiService"; // Import your apiService

// Create the Auth Context
const AuthContext = createContext(null);

// Create a provider component
export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("[AuthContext] Component mounted/updated");
    const verifyAuth = async () => {
      console.log("[AuthContext] Starting verifyAuth check");
      try {
        const data = await apiService.checkAuth();
        console.log("[AuthContext] checkAuth response:", data);

        // Check for admin token first
        const adminToken = localStorage.getItem("adminToken");
        if (adminToken) {
          setIsAdmin(true);
          setIsAuthenticated(true);
          setUser(data.user);
          return;
        }

        // Then check for regular user authentication
        if (data && data.isAuthenticated) {
          console.log("[AuthContext] Setting authenticated state to true");
          setIsAuthenticated(true);
          setIsAdmin(false);
          setUser(data.user);
        } else {
          console.log("[AuthContext] Setting authenticated state to false");
          setIsAuthenticated(false);
          setIsAdmin(false);
          setUser(null);
        }
      } catch (error) {
        console.error("[AuthContext] Authentication check failed:", error);
        setIsAuthenticated(false);
        setIsAdmin(false);
        setUser(null);
        localStorage.removeItem("authToken");
        localStorage.removeItem("adminToken");
      } finally {
        setLoading(false);
        console.log("[AuthContext] Loading state set to false");
      }
    };

    verifyAuth();
  }, []); // Empty dependency array means this runs once on mount

  // Function to call after successful login
  const login = (userData, isAdminUser = false) => {
    console.log("[AuthContext] Login called with user data:", userData);
    setIsAuthenticated(true);
    setIsAdmin(isAdminUser);
    setUser(userData);
    setLoading(false); // Ensure loading is false after login
  };

  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("adminToken");
    setIsAuthenticated(false);
    setIsAdmin(false);
    setUser(null);
  };

  // Provide the state and any auth functions through the context
  const contextValue = {
    isAuthenticated,
    isAdmin,
    user,
    loading,
    login, // Expose the login function
    logout,
  };

  console.log("[AuthContext] Current state:", {
    isAuthenticated,
    isAdmin,
    loading,
    user: user ? "exists" : "null",
  });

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
