import React, { createContext, useState, useEffect, useContext } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Add a small delay to ensure localStorage is updated after logout
    const timer = setTimeout(() => {
      // Check for token in localStorage on initial load
      const token = localStorage.getItem("authToken");
      console.log(
        "AuthContext useEffect: Checking localStorage for token. Found:",
        !!token
      );
      setIsLoggedIn(!!token);
    }, 50); // 50ms delay

    return () => clearTimeout(timer);
  }, []);

  const login = (token) => {
    localStorage.setItem("authToken", token);
    setIsLoggedIn(true);
  };

  const logout = () => {
    console.log("AuthContext: logout function called.");
    localStorage.removeItem("authToken");
    console.log("AuthContext: authToken removed from localStorage.");
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout, setIsLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
