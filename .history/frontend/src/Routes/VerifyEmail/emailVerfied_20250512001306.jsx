import "./VerifyEmail.css";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function EmailVerified() {
  const navigate = useNavigate();

  useEffect(() => {
    // Optional: Redirect after some time
    const timer = setTimeout(() => {
      // navigate('/dashboard'); // Redirect when ready
    }, 10000); // 10 seconds example

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="verification-success">
      <div className="verification-card">
        <div className="verification-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="#4CAF50"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
          </svg>
        </div>
        <h1>Your email has been verified!</h1>
        <div className="verification-message">
          <p>Now wait for the admin to review your registration.</p>
          <p>This process will take 1-2 business days.</p>
          <p>You will receive a confirmation email once approved.</p>
        </div>
        <div className="verification-footer">
          <p>We appreciate your patience.</p>
          <button className="home-button" onClick={() => navigate("/")}>
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );
}
