import React from "react";

const Card = ({ children, className = "" }) => {
  return <div className={`admin-panel-card ${className}`}>{children}</div>;
};

function CardHeader({ children, className = "", ...props }) {
  return (
    <div className={`admin-panel-card-header ${className}`} {...props}>
      {children}
    </div>
  );
}

function CardTitle({ children, className = "", ...props }) {
  return (
    <h3 className={`admin-panel-card-title ${className}`} {...props}>
      {children}
    </h3>
  );
}

function CardContent({ children, className = "", ...props }) {
  return (
    <div className={`admin-panel-card-content ${className}`} {...props}>
      {children}
    </div>
  );
}

export default Card;
export { CardHeader, CardTitle, CardContent };
