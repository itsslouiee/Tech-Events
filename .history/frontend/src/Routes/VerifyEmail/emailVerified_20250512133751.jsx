import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './EmailVerified.css';

const EmailVerified = () => {
  const [verificationStatus, setVerificationStatus] = useState('verifying');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        // Get token from URL
        const token = location.pathname.split('/').pop();
        
        const response = await fetch(`http://localhost:5000/public/verify-email/${token}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        const data = await response.json();

        if (response.ok) {
          setVerificationStatus('success');
          // Redirect to login after 3 seconds
          setTimeout(() => {
            navigate('/login');
          }, 3000);
        } else {
          setVerificationStatus('error');
          // Redirect to email-not-verified after 3 seconds
          setTimeout(() => {
            navigate('/email-not-verified');
          }, 3000);
        }
      } catch (error) {
        console.error('Verification error:', error);
        setVerificationStatus('error');
        setTimeout(() => {
          navigate('/email-not-verified');
        }, 3000);
      }
    };

    verifyEmail();
  }, [navigate, location]);

  return (
    <div className="email-verification-container">
      <div className="verification-box">
        {verificationStatus === 'verifying' && (
          <>
            <div className="loading-spinner"></div>
            <h2>Verifying your email...</h2>
            <p>Please wait while we verify your email address.</p>
          </>
        )}

        {verificationStatus === 'success' && (
          <>
            <div className="success-icon">✓</div>
            <h2>Email Verified Successfully!</h2>
            <p>Your email has been verified. You will be redirected to the login page.</p>
          </>
        )}

        {verificationStatus === 'error' && (
          <>
            <div className="error-icon">✕</div>
            <h2>Verification Failed</h2>
            <p>The verification link has expired or is invalid. You will be redirected to request a new verification link.</p>
          </>
        )}
      </div>
    </div>
  );
};

export default EmailVerified;
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './EmailVerified.css';

const EmailVerified = () => {
  const [verificationStatus, setVerificationStatus] = useState('verifying');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        // Get token from URL
        const token = location.pathname.split('/').pop();
        
        const response = await fetch(`http://localhost:5000/public/verify-email/${token}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        const data = await response.json();

        if (response.ok) {
          setVerificationStatus('success');
          // Redirect to login after 3 seconds
          setTimeout(() => {
            navigate('/login');
          }, 3000);
        } else {
          setVerificationStatus('error');
          // Redirect to email-not-verified after 3 seconds
          setTimeout(() => {
            navigate('/email-not-verified');
          }, 3000);
        }
      } catch (error) {
        console.error('Verification error:', error);
        setVerificationStatus('error');
        setTimeout(() => {
          navigate('/email-not-verified');
        }, 3000);
      }
    };

    verifyEmail();
  }, [navigate, location]);

  return (
    <div className="email-verification-container">
      <div className="verification-box">
        {verificationStatus === 'verifying' && (
          <>
            <div className="loading-spinner"></div>
            <h2>Verifying your email...</h2>
            <p>Please wait while we verify your email address.</p>
          </>
        )}

        {verificationStatus === 'success' && (
          <>
            <div className="success-icon">✓</div>
            <h2>Email Verified Successfully!</h2>
            <p>Your email has been verified. You will be redirected to the login page.</p>
          </>
        )}

        {verificationStatus === 'error' && (
          <>
            <div className="error-icon">✕</div>
            <h2>Verification Failed</h2>
            <p>The verification link has expired or is invalid. You will be redirected to request a new verification link.</p>
          </>
        )}
      </div>
    </div>
  );
};

export default EmailVerified;