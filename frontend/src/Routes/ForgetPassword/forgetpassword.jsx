import React, { useState } from "react";
import "./forgotpassword.css";
import { useNavigate, useLocation } from "react-router-dom";
import { API_BASE_URL } from "../../api/config";

export default function ForgetPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const isAdmin = location.pathname.includes('admin');
  const isOrganizer = !isAdmin; // Default to organizer if not admin

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Email is required");
      return;
    }

    try {
      let endpoint;
      if (isAdmin) {
        endpoint = `${API_BASE_URL}/admin/sendotp`;
      } else {
        endpoint = `${API_BASE_URL}/organizer/sendotp`;
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send OTP");
      }
      
      // Pass user type to OTP verify page
      navigate("/otpverify", { state: { email, isAdmin, isOrganizer } });
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-card">
        <h1>Forgot Password</h1>
        <p>Enter your email address</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group1">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          {error && (
            <div className="errorpart">
              <div className="error-message1">
                <p>{error}</p>
              </div>
            </div>
          )}

          <button type="submit" className="submit-button1">
            Reset Password
          </button>
        </form>

        <div className="back-link">
          <a href={isAdmin ? "/admin/login" : "/login"}>Back to Login</a>
        </div>
      </div>
    </div>
  );
}
