import React from "react";

const Input = ({ className = "", ...props }) => {
  return <input className={`admin-panel-input ${className}`} {...props} />;
};

export default Input;
