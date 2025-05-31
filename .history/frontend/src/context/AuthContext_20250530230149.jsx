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
      setLoading(true); // Ensure loading is true at the start of check
      try {
        const adminToken = localStorage.getItem("adminToken");
        const userToken = localStorage.getItem("authToken");

        if (adminToken) {
          console.log("[AuthContext] Admin token found. Verifying...");
          // If admin token exists, assume admin for now and verify with backend
          // This check might be redundant if backend /auth/check handles it
          // but provides a quick client-side hint.
          setIsAdmin(true);
          setIsAuthenticated(true);
          // Optionally, fetch admin user data if needed and not returned by checkAuth
          const data = await apiService.checkAuth(); // Use checkAuth to validate token
          if (data && data.isAuthenticated) {
            console.log("[AuthContext] Admin token valid.");
            setUser(data.user);
          } else {
            console.log("[AuthContext] Admin token invalid.");
            setIsAuthenticated(false);
            setIsAdmin(false);
            setUser(null);
            localStorage.removeItem("adminToken");
          }
        } else if (userToken) {
          console.log("[AuthContext] User token found. Verifying...");
          setIsAdmin(false);
          // Verify user token with backend
          const data = await apiService.checkAuth();
          if (data && data.isAuthenticated) {
            console.log("[AuthContext] User token valid.");
            setIsAuthenticated(true);
            setUser(data.user);
          } else {
            console.log("[AuthContext] User token invalid.");
            setIsAuthenticated(false);
            setUser(null);
            localStorage.removeItem("authToken");
          }
        } else {
          console.log("[AuthContext] No token found. Not authenticated.");
          // No tokens found
          setIsAuthenticated(false);
          setIsAdmin(false);
          setUser(null);
        }
      } catch (error) {
        console.error("[AuthContext] Authentication check failed:", error);
        // On any error during checkAuth, assume not authenticated and clear tokens
        setIsAuthenticated(false);
        setIsAdmin(false);
        setUser(null);
        localStorage.removeItem("authToken");
        localStorage.removeItem("adminToken");
      } finally {
        setLoading(false);
        console.log("[AuthContext] Loading state set to false");
        console.log("[AuthContext] Final state after verifyAuth:", {
          isAuthenticated,
          isAdmin,
          user: user ? "exists" : "null",
        });
      }
    };

    verifyAuth();
  }, []); // Empty dependency array means this runs once on mount

  // Function to call after successful login
  const login = (userData, isAdminUser = false) => {
    console.log(
      "[AuthContext] Login called with user data:",
      userData,
      "isAdmin:",
      isAdminUser
    );
    setIsAuthenticated(true);
    setIsAdmin(isAdminUser);
    setUser(userData);
    setLoading(false); // Ensure loading is false after login
    console.log("[AuthContext] State after login:", {
      isAuthenticated: true,
      isAdmin: isAdminUser,
      user: userData ? "exists" : "null",
    });
  };

  const logout = () => {
    console.log("[AuthContext] Logging out.");
    localStorage.removeItem("authToken");
    localStorage.removeItem("adminToken");
    setIsAuthenticated(false);
    setIsAdmin(false);
    setUser(null);
    console.log("[AuthContext] State after logout:", {
      isAuthenticated: false,
      isAdmin: false,
      user: null,
    });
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

  console.log("[AuthContext] Current state offered by context:", {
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
