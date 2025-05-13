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