import { Link } from "react-router-dom";

function EventCard({ event }) {
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  return (
    <Link to={`/event/${event._id}`} className="event-card-card">
      <div className="event-card-image-container">
        <img
          src={event.image || "/images/placeholder.png"}
          alt={event.title}
          className="event-card-image"
        />
        <div className="event-card-image-overlay"></div>
        <div className="event-card-logo-container">
          <img
            src={event.logo || "/images/avatar.png"}
            alt="Organizer Logo"
            className="event-card-logo"
          />
        </div>
      </div>
      <div className="event-card-header">
        <h3 className="event-card-title">{event.title}</h3>
        <div className="header-divider"></div>
      </div>
      <div className="event-card-details">
        <div className="event-card-detail">
          <i className="fas fa-bell"></i>
          <span>Registration Deadline: {formatDate(event.deadline)}</span>
        </div>
        <div className="event-card-detail">
          <i className="fas fa-calendar"></i>
          <span>
            {formatDate(event.startDate)} - {formatDate(event.endDate)}
          </span>
        </div>
        <div className="event-card-detail">
          <i className="fas fa-map-marker-alt"></i>
          <span>{event.location}</span>
        </div>
        <div className="event-card-detail">
          <i className="fas fa-award"></i>
          <span>{event.prize || "No prizes specified"}</span>
        </div>
      </div>
    </Link>
  );
}

export default EventCard;
