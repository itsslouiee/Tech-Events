import { Link } from "react-router-dom";

function EventCard({ event }) {
  // Ensure event exists and has required properties
  if (!event) return null;

  // Match the data structure used in EventDetail
  const basicInfo = event.basicInfo || {};
  const details = event.details || {};
  const registration = event.registration || {};

  // Unified date formatting (same as EventDetail)
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const options = { day: "2-digit", month: "2-digit", year: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <Link
      to={`/event/${event.id || event._id}`}
      className="event-card"
      state={{ event }} // Pass entire event object via state
    >
      <div className="event-image-container">
        <img
          src={basicInfo.eventLogo || "/images/placeholder.png"}
          alt={basicInfo.title}
          className="event-image"
        />
        <div className="event-image-overlay"></div>
        <div className="event-logo-container">
          <img
            src={basicInfo.organizerLogo || "/images/avatar.png"}
            alt="Organizer Logo"
            className="event-logo"
          />
        </div>
      </div>
      <div className="event-header">
        <h3 className="event-title">{basicInfo.title}</h3>
        <div className="header-divider"></div>
      </div>
      <div className="event-details">
        <div className="event-detail">
          <i className="fas fa-calendar"></i>
          <span>Date: {formatDate(basicInfo.startDate)}</span>
        </div>
        <div className="event-detail">
          <i className="fas fa-bell"></i>
          <span>Deadline: {formatDate(registration.deadline)}</span>
        </div>
        <div className="event-detail">
          <i className="fas fa-map-marker-alt"></i>
          <span>
            {details.locationType === "ON-Site" ? details.city : "Online"}
          </span>
        </div>
        <div className="event-detail">
          <i className="fas fa-award"></i>
          <span>
            {event.prizes?.length
              ? `${event.prizes.length} prizes`
              : "No prizes"}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default EventCard;
