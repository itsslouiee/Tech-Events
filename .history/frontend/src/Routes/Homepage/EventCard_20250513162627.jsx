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
    <Link to={`/event/${event._id}`} className="bilal-event-card">
      <div className="bilal-event-image-container">
        <img
          src={event.image || "/images/placeholder.png"}
          alt={event.title}
          className="bilal-event-image"
        />
        <div className="bilal-event-image-overlay"></div>
        <div className="bilal-event-logo-container">
          <img
            src={event.logo || "/images/avatar.png"}
            alt="Organizer Logo"
            className="bilal-event-logo"
          />
        </div>
      </div>
      <div className="bilal-event-header">
        <h3 className="bilal-event-title">{event.title}</h3>
        <div className="bilal-header-divider"></div>
      </div>
      <div className="bilal-event-details">
        <div className="bilal-event-detail">
          <i className="fas fa-bell"></i>
          <span>Registration Deadline: {formatDate(event.deadline)}</span>
        </div>
        <div className="bilal-event-detail">
          <i className="fas fa-calendar"></i>
          <span>
            {formatDate(event.startDate)} - {formatDate(event.endDate)}
          </span>
        </div>
        <div className="bilal-event-detail">
          <i className="fas fa-map-marker-alt"></i>
          <span>{event.location}</span>
        </div>
        <div className="bilal-event-detail">
          <i className="fas fa-award"></i>
          <span>{event.prize || "No prizes specified"}</span>
        </div>
      </div>
    </Link>
  );
}

export default EventCard;
