import "./VerifyEmail.css";
export default function VerifyEmail() {
  return (
    <div className="waiting">
      <div className="waiting-email">
        <h1>This verification link has expired or is invalid </h1>
        <p>Please check your inbox to continue.</p>
      </div>
    </div>
  );
}
