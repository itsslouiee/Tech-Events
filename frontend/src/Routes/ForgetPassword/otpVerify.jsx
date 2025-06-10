import React, { useState } from "react";
import "./otpVerify.css";
import { useNavigate, useLocation } from "react-router-dom";
import { API_BASE_URL } from "../../api/config";

export default function OtpVerify() {
  const [otp1, setOtp1] = useState("");
  const [otp2, setOtp2] = useState("");
  const [otp3, setOtp3] = useState("");
  const [otp4, setOtp4] = useState("");
  const [otp5, setOtp5] = useState("");
  const [otp6, setOtp6] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const isAdmin = location.state?.isAdmin;
  const isOrganizer = location.state?.isOrganizer;

  const handleChange = (e, setter, nextField) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      setter(value);
      if (value && nextField) {
        nextField.focus();
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otp = otp1 + otp2 + otp3 + otp4 + otp5 + otp6;

    setError("");
    setSuccessMessage("");

    if (otp.length !== 6) {
      setError("Please enter 6-digit code");
      return;
    }

    try {
      let endpoint;
      if (isAdmin) {
        endpoint = `${API_BASE_URL}/admin/verify-otp`;
      } else {
        endpoint = `${API_BASE_URL}/organizer/verify-otp`;
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ otp }),
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Verification failed");

      navigate("/newpassword", { state: { isAdmin, isOrganizer } });
    } catch (error) {
      setError(error.message);
    }
  };

  const handleResend = async () => {
    setError("");
    setSuccessMessage("");

    try {
      let endpoint;
      if (isAdmin) {
        endpoint = `${API_BASE_URL}/admin/resendotp`;
      } else {
        endpoint = `${API_BASE_URL}/organizer/resendotp`;
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to resend OTP");
      }

      setOtp1("");
      setOtp2("");
      setOtp3("");
      setOtp4("");
      setOtp5("");
      setOtp6("");

      document.getElementById("otp1").focus();

      setSuccessMessage("New OTP has been sent successfully");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="otp-verify-otp-container">
      <div className="otp-verify-otp-card">
        <h1>Verify Your OTP</h1>
        <p>Enter the 6-digit code sent to your email</p>
        {error && <div className="otp-error-message">{error}</div>}
        {successMessage && (
          <div className="otp-success-message">{successMessage}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="otp-otp-input-group">
            <input
              id="otp1"
              type="text"
              maxLength="1"
              className="otp-otp-input"
              value={otp1}
              onChange={(e) =>
                handleChange(e, setOtp1, document.getElementById("otp2"))
              }
              onFocus={(e) => e.target.select()}
            />
            <input
              id="otp2"
              type="text"
              maxLength="1"
              className="otp-otp-input"
              value={otp2}
              onChange={(e) =>
                handleChange(e, setOtp2, document.getElementById("otp3"))
              }
              onFocus={(e) => e.target.select()}
            />
            <input
              id="otp3"
              type="text"
              maxLength="1"
              className="otp-otp-input"
              value={otp3}
              onChange={(e) =>
                handleChange(e, setOtp3, document.getElementById("otp4"))
              }
              onFocus={(e) => e.target.select()}
            />
            <input
              id="otp4"
              type="text"
              maxLength="1"
              className="otp-otp-input"
              value={otp4}
              onChange={(e) =>
                handleChange(e, setOtp4, document.getElementById("otp5"))
              }
              onFocus={(e) => e.target.select()}
            />
            <input
              id="otp5"
              type="text"
              maxLength="1"
              className="otp-otp-input"
              value={otp5}
              onChange={(e) =>
                handleChange(e, setOtp5, document.getElementById("otp6"))
              }
              onFocus={(e) => e.target.select()}
            />
            <input
              id="otp6"
              type="text"
              maxLength="1"
              className="otp-otp-input"
              value={otp6}
              onChange={(e) => handleChange(e, setOtp6)}
              onFocus={(e) => e.target.select()}
            />
          </div>
          <button type="submit" className="otp-verify-button">
            Verify
          </button>
        </form>

        <div className="otp-resend-text">
          Didn't receive the code?{" "}
          <a
            href="#"
            className="otp-resend-link"
            onClick={(e) => {
              e.preventDefault();
              handleResend();
            }}
          >
            Resend
          </a>
        </div>
      </div>
    </div>
  );
}
