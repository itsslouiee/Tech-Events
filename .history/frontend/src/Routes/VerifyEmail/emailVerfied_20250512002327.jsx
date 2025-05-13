import "./VerifyEmail.css";
export default function EmailVerified() {
  return (
    <div className="waiting">
      <div className="waiting-email">
        <h1>Your email has been verified! </h1>
        <p>Now wait for the admin to review your registration.</p>
        <p>This process will take 1-2 days.</p>
        <p>You will receive an email once the review is complete.</p>
        <p>We appreciate your patience.</p>

      </div>
    </div>
  );
}
import "./VerifyEmail.css";
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function EmailVerified() {
  const navigate = useNavigate();

  useEffect(() => {
    // Optional: Auto-redirect after delay
    const timer = setTimeout(() => {
      // navigate('/'); // Uncomment to enable auto-redirect
    }, 10000);
    
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="waiting">
      <div className="waiting-email">
        <div className="success-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </div>
        <h1>Your email has been verified!</h1>
        <div className="message-group">
          <p>Now wait for the admin to review your registration.</p>
          <p>This process will take 1-2 days.</p>
          <p>You will receive an email once the review is complete.</p>
        </div>
        <p className="appreciation">We appreciate your patience.</p>
        <button 
          className="return-button"
          onClick={() => navigate('/')}
        >
          Return to Homepage
        </button>
      </div>
    </div>
  );
}