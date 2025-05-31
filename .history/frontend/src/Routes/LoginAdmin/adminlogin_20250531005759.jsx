import React, { useState } from "react";
import "./adminlogin.css";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (!email || !password) {
      setError("Email and password are required");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });

      const contentType = response.headers.get("content-type");
      let data;

      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        const textResponse = await response.text();
        console.error("Non-JSON response:", textResponse);
        throw new Error("Server returned an invalid response");
      }

      if (!response.ok) {
        throw new Error(data.error || "Login failed");
      }

      console.log("Admin login successful:", data);

      if (data.token) {
        localStorage.setItem("adminToken", data.token);
        localStorage.removeItem("authToken");
        localStorage.removeItem("userData");
        localStorage.removeItem("organizerData");

        window.location.href = "/admin/dashboard";
      } else {
        throw new Error("No authentication token received");
      }
    } catch (error) {
      console.error("Admin login error:", error);
      setError(error.message || "An error occurred during login");
      setIsLoading(false);
    }
  };

  return (
    <div className="admino-login-container">
      <div className="admino-login-card">
        <h1 className="admino-login-title">Welcome Administrator</h1>
        <p className="admino-login-des">Your access to control panel</p>

        <form onSubmit={handleSubmit} className="admino-login-form" noValidate>
          <div className="admino-form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>
          <div className="admino-form-group admino-group1">
            <label htmlFor="password">Password</label>
            <div className="admino-password-input-container">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
              <span
                className="admino-password-toggle"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>
          <div className="admino-errorpart">
            {error && (
              <div className="admino-error-message">
                <p>{error}</p>
              </div>
            )}
            <div className="admino-forgot-password">
              <a href="/forgotpassword" className="admino-forgot-link">
                Forgot your password?
              </a>
            </div>
          </div>
          <button
            type="submit"
            className="admino-login-button"
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Log In"}
          </button>
        </form>
      </div>
    </div>
  );
}
