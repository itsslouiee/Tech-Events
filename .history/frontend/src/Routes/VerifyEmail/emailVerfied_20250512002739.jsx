import "./VerifyEmail.css";
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function EmailVerified() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
    }, 10000);
    
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="waiting">
      <div className="waiting-email1">
        <h1>Your email has been verified!</h1>
          <p>Now wait for the admin to review your registration.</p>
          <p>This process will take 1-2 days.</p>
          <p>You will receive an email once the review is complete.</p>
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