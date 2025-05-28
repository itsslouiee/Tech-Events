import React from "react";

const Avatar = ({ src, alt, className = "" }) => {
  return (
    <img src={src} alt={alt} className={`admin-panel-avatar ${className}`} />
  );
};

export default Avatar;
