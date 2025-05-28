import { Link } from "react-router-dom";

function EventCard({ event }) {
  console.log("EventCard received event:", event); // Debug log
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const handleImageError = (e) => {
    e.target.src = "/images/placeholder.png";
  };

  const handleLogoError = (e) => {
    e.target.src = "/images/avatar.png";
  };

  return (
    <Link to={`/event/${event._id}`} className="event-card">
      {" "}
      <div className="event-image-container">
        <img
          src={event.image || "/images/placeholder.png"}
          alt={event.title}
          className="event-image"
          onError={handleImageError}
        />
        <div className="event-image-overlay"></div>
        <div className="event-logo-container">
          <img
            src={event.logo || "/images/avatar.png"}
            alt="Organizer Logo"
            className="event-logo"
            onError={handleLogoError}
          />
        </div>
      </div>
      <div className="event-header">
        <h3 className="event-title">{event.title}</h3>
        <div className="header-divider"></div>
      </div>
      <div className="event-details">
        <div className="event-detail">
          <i className="fas fa-bell"></i>
          <span>Registration Deadline: {formatDate(event.deadline)}</span>
        </div>
        <div className="event-detail">
          <i className="fas fa-calendar"></i>
          <span>
            {formatDate(event.startDate)} - {formatDate(event.endDate)}
          </span>
        </div>
        <div className="event-detail">
          <i className="fas fa-map-marker-alt"></i>
          <span>{event.location}</span>
        </div>
        <div className="event-detail">
          <i className="fas fa-award"></i>
          <span>{event.prize || "No prizes specified"}</span>
        </div>
      </div>
    </Link>
  );
}

export default EventCard;
