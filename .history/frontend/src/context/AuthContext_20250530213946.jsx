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
    const verifyAuth = async () => {
      try {
        const data = await apiService.checkAuth();
        if (data.isAuthenticated) {
          setIsAuthenticated(true);
          setUser(data.user); // Assuming the backend returns user details
        } else {
          setIsAuthenticated(false);
          setUser(null);
        }
      } catch (error) {
        console.error("Authentication check failed:", error);
        setIsAuthenticated(false);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    verifyAuth();
  }, []); // Empty dependency array means this runs once on mount

  // Function to call after successful login
  const login = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
    setLoading(false); // Ensure loading is false after login
  };

  // Function to call for logout
  const logout = () => {
    localStorage.removeItem("authToken"); // Remove token from local storage
    setIsAuthenticated(false);
    setUser(null);
    // Optionally, make a backend call to invalidate the token on the server side
    // apiService.logout();
  };

  // Provide the state and any auth functions through the context
  const contextValue = {
    isAuthenticated,
    user,
    loading,
    login, // Expose the login function
    logout, // Expose the logout function
    // You can add a logout function here later if needed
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
