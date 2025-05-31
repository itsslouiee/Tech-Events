import React from "react";
import { Link } from "react-router-dom";

function OrgCard({ organizer }) {
  return (
    <Link to={organizer.link} className="orgcard-item">
      <div className="orgcard-logo-container">
        <img
          src={organizer.logoUrl || "/images/avatar.png"}
          alt={`${organizer.name} Logo`}
          className="orgcard-logo"
        />
      </div>
      <div className="orgcard-info">
        <h3 className="orgcard-name">{organizer.name}</h3>
        <p className="orgcard-events-count">{organizer.eventCount} Events</p>
      </div>
    </Link>
  );
}

export default OrgCard;
