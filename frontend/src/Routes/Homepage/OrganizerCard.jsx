import { Link } from "react-router-dom";

function OrganizerCard({ organizer }) {
  return (
    <Link
      to={organizer.link}
      className="home-organizer-card"
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="organizer-logo-container">
        <img
          src={organizer.logoUrl || "/images/avatar.png"}
          alt={`${organizer.name} Logo`}
          className="home-organizer-logo"
        />
      </div>
      <h3 className="home-organizer-name">{organizer.name}</h3>
      <p className="home-organizer-events">{organizer.eventCount} Events</p>
      <span className="home-organizer-link">Explore</span>
    </Link>
  );
}

export default OrganizerCard;
