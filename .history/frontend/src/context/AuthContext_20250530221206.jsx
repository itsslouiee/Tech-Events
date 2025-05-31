import React, {
  createContext,
  useState,
  useEffect,
  useContext,
  useCallback,
} from "react";
import { apiService } from "../api/apiService"; // Import your apiService

// Create the Auth Context
const AuthContext = createContext(null);

// Create a provider component
export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const verifyAuth = useCallback(async () => {
    console.log("[AuthContext] Starting verifyAuth check");
    try {
      const data = await apiService.checkAuth();
      console.log("[AuthContext] checkAuth response:", data);
      if (data && data.isAuthenticated) {
        console.log("[AuthContext] Setting authenticated state to true");
        setIsAuthenticated(true);
        setUser(data.user);
      } else {
        console.log("[AuthContext] Setting authenticated state to false");
        setIsAuthenticated(false);
        setUser(null);
      }
    } catch (error) {
      console.error("[AuthContext] Authentication check failed:", error);
      setIsAuthenticated(false);
      setUser(null);
      localStorage.removeItem("authToken");
    } finally {
      setLoading(false);
      console.log("[AuthContext] Loading state set to false");
    }
  }, []);

  useEffect(() => {
    console.log("[AuthContext] Component mounted/updated");
    verifyAuth();
  }, [verifyAuth]);

  const login = useCallback((userData) => {
    console.log("[AuthContext] Login called with user data:", userData);
    setIsAuthenticated(true);
    setUser(userData);
    setLoading(false);
  }, []);

  const logout = useCallback(() => {
    console.log("[AuthContext] Logout called");
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem("authToken");
  }, []);

  // Provide the state and any auth functions through the context
  const contextValue = {
    isAuthenticated,
    user,
    loading,
    login,
    logout,
    verifyAuth, // Expose verifyAuth to force re-verification when needed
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
