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
    <Link to={`/event/${event._id}`} className="home-event-card">
      <div className="home-event-image-container">
        <img
          src={event.image || "/images/placeholder.png"}
          alt={event.title}
          className="home-event-image"
        />
        <div className="home-event-image-overlay"></div>
        <div className="home-event-logo-container">
          <img
            src={event.logo || "/images/avatar.png"}
            alt="Organizer Logo"
            className="home-event-logo"
          />
        </div>
      </div>
      <div className="home-event-header">
        <h3 className="home-event-title">{event.title}</h3>
        <div className="home-header-divider"></div>
      </div>
      <div className="home-event-details">
        <div className="home-event-detail">
          <i className="fas fa-bell"></i>
          <span>Registration Deadline: {formatDate(event.deadline)}</span>
        </div>
        <div className="home-event-detail">
          <i className="fas fa-calendar"></i>
          <span>
            {formatDate(event.startDate)} - {formatDate(event.endDate)}
          </span>
        </div>
        <div className="home-event-detail">
          <i className="fas fa-map-marker-alt"></i>
          <span>{event.location}</span>
        </div>
        <div className="home-event-detail">
          <i className="fas fa-award"></i>
          <span>{event.prize || "No prizes specified"}</span>
        </div>
      </div>
    </Link>
  );
}

export default EventCard;
