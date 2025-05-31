import React, { useState } from "react";
import "./forgotPassword.css";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/auth/forgotpassword",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send reset email");
      }

      // Assuming the backend sends a success message or status
      // and the next step is to verify OTP
      navigate("/verify-otp"); // Navigate to OTP verification page
    } catch (error) {
      setError(error.message || "An error occurred. Please try again.");
    }
  };

  return (
    <div className="forget-forgot-password-container">
      <div className="forget-forgot-password-card">
        <h1>Forgot Password</h1>
        <p>Enter your email to receive a reset code.</p>
        <form onSubmit={handleSubmit}>
          <div className="forget-form-group1">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="forget-submit-button1">
            Send Reset Code
          </button>
        </form>
        <div className="forget-back-link">
          <a href="/login">Back to Login</a>
        </div>
      </div>
    </div>
  );
}
