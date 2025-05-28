import React from "react";

const Alert = ({ variant = "success", children, className = "" }) => {
  const variantClass =
    variant === "success"
      ? "admin-panel-alert-success"
      : "admin-panel-alert-error";

  return (
    <div className={`admin-panel-alert ${variantClass} ${className}`}>
      {children}
    </div>
  );
};

export default Alert;

function AlertTitle({ children, className = "", ...props }) {
  return (
    <h5 className={`admin-panel-alert-title ${className}`} {...props}>
      {children}
    </h5>
  );
}

function AlertDescription({ children, className = "", ...props }) {
  return (
    <div className={`admin-panel-alert-description ${className}`} {...props}>
      {children}
    </div>
  );
}

export { AlertTitle, AlertDescription };
