// import { useEffect } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import jwt_decode from "jwt-decode";
// import "./VerifyEmail.css";

// export default function EmailVerified() {
//   const [verificationStatus, setVerificationStatus] = useState('verifying');
//   const navigate = useNavigate();
//   const location = useLocation();

//   useEffect(() => {
//     const verifyEmail = async () => {
//       try {
//         // Get token from URL
//         const token = location.pathname.split('/').pop();
        
//         const response = await fetch(`http://localhost:5000/public/verify-email/${token}`, {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//         });

//         const data = await response.json();

//         if (response.ok) {
//           setVerificationStatus('success');
//           // Redirect to login after 3 seconds
//           setTimeout(() => {
//             navigate('/login');
//           }, 3000);
//         } else {
//           setVerificationStatus('error');
//           // Redirect to email-not-verified after 3 seconds
//           setTimeout(() => {
//             navigate('/email-not-verified');
//           }, 3000);
//         }
//       } catch (error) {
//         console.error('Verification error:', error);
//         setVerificationStatus('error');
//         setTimeout(() => {
//           navigate('/email-not-verified');
//         }, 3000);
//       }
//     };

//     verifyEmail();
//   }, [navigate, location]);

//   return (
//     <div className="waiting">
//       <div className="waiting-email1">
//         <h1>Your email has been verified!</h1>
//         <p>Now wait for the admin to review your registration.</p>
//         <p>This process will take 1-2 days.</p>
//         <p>You will receive an email once the review is complete.</p>
//         <p className="appreciation">We appreciate your patience.</p>
//         <button className="return-button" onClick={() => navigate("/")}>
//           Return to Homepage
//         </button>
//       </div>
//     </div>
//   );
// };
// import React, { useEffect, useState } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import './EmailVerified.css';

// const EmailVerified = () => {
//   const [verificationStatus, setVerificationStatus] = useState('verifying');
//   const navigate = useNavigate();
//   const location = useLocation();

//   useEffect(() => {
//     const verifyEmail = async () => {
//       try {
//         // Get token from URL
//         const token = location.pathname.split('/').pop();
        
//         const response = await fetch(`http://localhost:5000/public/verify-email/${token}`, {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//         });

//         const data = await response.json();

//         if (response.ok) {
//           setVerificationStatus('success');
//           // Redirect to login after 3 seconds
//           setTimeout(() => {
//             navigate('/login');
//           }, 3000);
//         } else {
//           setVerificationStatus('error');
//           // Redirect to email-not-verified after 3 seconds
//           setTimeout(() => {
//             navigate('/email-not-verified');
//           }, 3000);
//         }
//       } catch (error) {
//         console.error('Verification error:', error);
//         setVerificationStatus('error');
//         setTimeout(() => {
//           navigate('/email-not-verified');
//         }, 3000);
//       }
//     };

//     verifyEmail();
//   }, [navigate, location]);

//   return (
//     <div className="email-verification-container">
//       <div className="verification-box">
//         {verificationStatus === 'verifying' && (
//           <>
//             <div className="loading-spinner"></div>
//             <h2>Verifying your email...</h2>
//             <p>Please wait while we verify your email address.</p>
//           </>
//         )}

//         {verificationStatus === 'success' && (
//           <>
//             <div className="success-icon">✓</div>
//             <h2>Email Verified Successfully!</h2>
//             <p>Your email has been verified. You will be redirected to the login page.</p>
//           </>
//         )}

//         {verificationStatus === 'error' && (
//           <>
//             <div className="error-icon">✕</div>
//             <h2>Verification Failed</h2>
//             <p>The verification link has expired or is invalid. You will be redirected to request a new verification link.</p>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default EmailVerified;
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./EmailVerified.css";

export default function EmailVerified() {
  const navigate = useNavigate();
  const { token } = useParams();
  const [verificationStatus, setVerificationStatus] = useState("verifying");

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/organizer/verify-email/${token}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();

        if (response.ok) {
          setVerificationStatus("success");
          // Wait for 3 seconds before redirecting
          setTimeout(() => {
            navigate("/login");
          }, 3000);
        } else {
          setVerificationStatus("error");
          // Wait for 3 seconds before redirecting
          setTimeout(() => {
            navigate("/email-not-verified");
          }, 3000);
        }
      } catch (error) {
        console.error("Verification error:", error);
        setVerificationStatus("error");
        setTimeout(() => {
          navigate("/email-not-verified");
        }, 3000);
      }
    };

    verifyEmail();
  }, [token, navigate]);

  return (
    <div className="waiting">
      <div className="waiting-email1">
        {verificationStatus === "verifying" && (
          <>
            <div className="loading-spinner"></div>
            <h1>Verifying your email...</h1>
            <p>Please wait while we verify your email address.</p>
          </>
        )}

        {verificationStatus === "success" && (
          <>
            <h1>Your email has been verified!</h1>
            <p>Now wait for the admin to review your registration.</p>
            <p>This process will take 1-2 days.</p>
            <p>You will receive an email once the review is complete.</p>
            <p className="appreciation">We appreciate your patience.</p>
            <button
              className="return-button"
              onClick={() => navigate("/login")}
            >
              Go to Login
            </button>
          </>
        )}

        {verificationStatus === "error" && (
          <>
            <h1>Verification Failed</h1>
            <p>The verification link has expired or is invalid.</p>
            <p>You will be redirected to request a new verification link.</p>
          </>
        )}
      </div>
    </div>
  );
}