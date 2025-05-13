import "./VerifyEmail.css";
export default function EmailnotVerified() {
  return (
    <div className="waiting">
      <div className="waiting-email2">
        <h1>This verification link has expired or is invalid </h1>
        <p>
          To continue, please register again at{" "}
          <a className="" href="https://workspace.google.com/intl/fr_ch/gmail/">
            techeventsofficial@gmail.com.
          </a>
        </p>
      </div>
    </div>
  );
}
