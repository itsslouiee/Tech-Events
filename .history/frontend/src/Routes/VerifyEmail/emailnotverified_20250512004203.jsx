import "./VerifyEmail.css";
export default function EmailnotVerified() {
  return (
    <div className="waiting">
      <div className="waiting-email2">
        <h1>This verification link has expired or is invalid </h1>
        <p>To continue, please register again at <a href=""></a>techeventsofficial@gmail.com.</p>
      </div>
    </div>
  );
}
