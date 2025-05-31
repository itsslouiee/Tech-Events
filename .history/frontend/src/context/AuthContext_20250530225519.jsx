import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const adminToken = localStorage.getItem("adminToken");

      if (adminToken) {
        // Verify admin token
        const response = await axios.get("http://localhost:5000/admin/verify", {
          headers: {
            Authorization: `Bearer ${adminToken}`,
          },
        });

        if (response.data.valid) {
          setIsAdmin(true);
          setIsAuthenticated(true);
          setUser(response.data.admin);
        } else {
          localStorage.removeItem("adminToken");
          setIsAdmin(false);
          setIsAuthenticated(false);
          setUser(null);
        }
      } else if (token) {
        // Verify user token
        const response = await axios.get(
          "http://localhost:5000/api/auth/verify",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.data.valid) {
          setIsAuthenticated(true);
          setUser(response.data.user);
        } else {
          localStorage.removeItem("authToken");
          setIsAuthenticated(false);
          setUser(null);
        }
      } else {
        setIsAuthenticated(false);
        setIsAdmin(false);
        setUser(null);
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      localStorage.removeItem("authToken");
      localStorage.removeItem("adminToken");
      setIsAuthenticated(false);
      setIsAdmin(false);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      if (response.data.token) {
        localStorage.setItem("authToken", response.data.token);
        setIsAuthenticated(true);
        setUser(response.data.user);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  const adminLogin = async (email, password) => {
    try {
      const response = await axios.post("http://localhost:5000/admin/login", {
        email,
        password,
      });

      if (response.data.token) {
        localStorage.setItem("adminToken", response.data.token);
        setIsAdmin(true);
        setIsAuthenticated(true);
        setUser(response.data.admin);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Admin login failed:", error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("adminToken");
    setIsAuthenticated(false);
    setIsAdmin(false);
    setUser(null);
  };

  const value = {
    isAuthenticated,
    isAdmin,
    loading,
    user,
    login,
    adminLogin,
    logout,
    checkAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
