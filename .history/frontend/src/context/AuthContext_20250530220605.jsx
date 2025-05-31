import React, { createContext, useState, useEffect, useContext } from "react";
import { apiService } from "../api/apiService"; // Import your apiService

// Create the Auth Context
const AuthContext = createContext(null);

// Create a provider component
export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("[AuthContext] Component mounted/updated");
    const verifyAuth = async () => {
      console.log("[AuthContext] Starting verifyAuth check");
      try {
        const data = await apiService.checkAuth();
        console.log("[AuthContext] checkAuth response:", data);
        if (data && data.isAuthenticated) {
          console.log("[AuthContext] Setting authenticated state to true");
          setIsAuthenticated(true);
          setUser(data.user); // Assuming backend returns user data
        } else {
          console.log("[AuthContext] Setting authenticated state to false");
          // If checkAuth explicitly returns not authenticated or data is null/undefined
          setIsAuthenticated(false);
          setUser(null);
          // Consider clearing the token if checkAuth explicitly says it's invalid
          // localStorage.removeItem('authToken');
        }
      } catch (error) {
        console.error("[AuthContext] Authentication check failed:", error);
        // On any error during checkAuth, assume not authenticated and clear token
        setIsAuthenticated(false);
        setUser(null);
        localStorage.removeItem("authToken"); // Clear potentially invalid token
      } finally {
        setLoading(false);
        console.log("[AuthContext] Loading state set to false");
      }
    };

    verifyAuth();
  }, []); // Empty dependency array means this runs once on mount

  // Function to call after successful login
  const login = (userData) => {
    console.log("[AuthContext] Login called with user data:", userData);
    setIsAuthenticated(true);
    setUser(userData);
    setLoading(false); // Ensure loading is false after login
  };

  // We don't have a backend logout endpoint implemented in the provided code,
  // but a frontend logout would typically clear local storage and update state.
  // const logout = () => {
  //   localStorage.removeItem('authToken');
  //   setIsAuthenticated(false);
  //   setUser(null);
  // };

  // Provide the state and any auth functions through the context
  const contextValue = {
    isAuthenticated,
    user,
    loading,
    login, // Expose the login function
    // logout,
  };

  console.log("[AuthContext] Current state:", {
    isAuthenticated,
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
