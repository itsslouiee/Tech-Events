import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import jwt_decode from "jwt-decode";
import "./VerifyEmail.css";

const EmailVerification = () => {
  const navigate = useNavigate();
  const { token } = useParams();

  useEffect(() => {
    const verifyToken = () => {
      try {
        // Decode the JWT token to check expiration
        const decoded = jwt_decode(token);
        const currentTime = Date.now() / 1000; // Current time in seconds

        if (decoded.exp < currentTime) {
          // Token expired - redirect to not-verified page
          navigate("/emailnotverified");
          return;
        }

        // Token is valid - redirect to verified page
        navigate("/emailverified");
      } catch (error) {
        console.error("Verification error:", error);
        navigate("/emailnotverified");
      }
    };

    verifyToken();
  }, [token, navigate]);
  return (
    <div className="waiting">
      <div className="waiting-email1">
        <h1>Your email has been verified!</h1>
        <p>Now wait for the admin to review your registration.</p>
        <p>This process will take 1-2 days.</p>
        <p>You will receive an email once the review is complete.</p>
        <p className="appreciation">We appreciate your patience.</p>
        <button className="return-button" onClick={() => navigate("/")}>
          Return to Homepage
        </button>
      </div>
    </div>
  );
};
