import React, { useState, useEffect } from "react";
import "./EventDetail.css";
import { Bs1CircleFill, Bs2CircleFill, Bs3CircleFill } from "react-icons/bs";
import { IoLinkSharp, IoLocationSharp } from "react-icons/io5";
import { MdOutlineMoneyOffCsred } from "react-icons/md";
import { GiSandsOfTime } from "react-icons/gi";
import { useParams } from "react-router-dom";
import logoevent from "../../assets/daynasor.jpg";
import logoorganizer from "../../assets/daynasor.jpg";

const EventComponent = () => {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEventDetails = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/events/${eventId}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch event details");
        }
        const data = await response.json();
        setEvent(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEventDetails();
  }, [eventId]);

  // Format date helper
  const formatDate = (dateString) => {
    const options = { day: "2-digit", month: "2-digit", year: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  // Get place text helper
  const getPlaceText = (place) => {
    switch (place) {
      case 1:
        return "first";
      case 2:
        return "second";
      case 3:
        return "Third";
      default:
        return `${place}th`;
    }
  };

  if (loading) {
    return <div className="event-detail-container">Loading...</div>;
  }

  if (error) {
    return <div className="event-detail-container">Error: {error}</div>;
  }

  if (!event) {
    return <div className="event-detail-container">Event not found</div>;
  }

  return (
    <div className="event-detail-container">
      <div className="event-header">
        <div className="event-organizername">
          {" "}
          {event.logo && (
            <img
              src={event.logo}
              alt={event.eventName}
              className="event-logo"
            />
          )}{" "}
          <h1 className="event-name">{event.eventName}</h1>
        </div>
        <div className="event-tags">
          <div className="event-tag event-organizer">
            <div>
              {" "}
              Organized by {event.organizerId?.organizationName || "Unknown"}
            </div>
            {event.organizerId?.logo && (
              <img
                src={event.organizerId.logo}
                alt={`${event.organizerId.organizationName} logo`}
                className="organizer-logo"
              />
            )}{" "}
          </div>
          <div className="event-tag event-date">
            AT {formatDate(event.eventDate)}
          </div>
        </div>
        <div className="event-badges">
          <div className="event-badge">{event.eventType}</div>
          <div className="event-badge">{event.eventMode}</div>
          <div className="event-badge">{event.isFree ? "free" : "paying"}</div>
          {event.category && (
            <div
              className={`event-badge category-badge ${event.category.toLowerCase()}-badge`}
            >
              {event.category}
            </div>
          )}
        </div>
      </div>
      <section className="event-section">
        <h2>Description</h2>
        <div className="event-section-content">
          <p className="event-info">{event.description}</p>
        </div>
      </section>
      {event.eventMode === "ON-Site" && event.location && (
        <section className="event-section">
          <h2>Location</h2>
          <div className="event-section-content event-with-icon">
            <IoLocationSharp className="event-section-icon" size={20} />
            <p className="event-info">{event.location}</p>
          </div>
        </section>
      )}
      <section className="event-section">
        <h2>Deadline</h2>
        <div className="event-section-content event-with-icon">
          <GiSandsOfTime className="event-section-icon" size={20} />
          <p className="event-info">{formatDate(event.deadline)}</p>
        </div>
      </section>
      {event.prizes && event.prizes.length > 0 && (
        <section className="event-section">
          <h2>Prizes</h2>
          <div className="event-section-content">
            {event.prizes.map((prize, index) => (
              <div key={index} className="event-prize-item event-with-icon">
                {index === 0 && (
                  <Bs1CircleFill
                    className="event-section-icon"
                    size={20}
                    color="gold"
                  />
                )}
                {index === 1 && (
                  <Bs2CircleFill
                    className="event-section-icon"
                    size={20}
                    color="silver"
                  />
                )}
                {index === 2 && (
                  <Bs3CircleFill
                    className="event-section-icon"
                    size={20}
                    color="#cd7f32"
                  />
                )}
                <p className="event-info">{event.cost}</p>
                <p>{`${getPlaceText(index + 1)} place : ${prize}`}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      {!event.isFree && event.cost && (
        <section className="event-section">
          <h2>Cost</h2>
          <div className="event-section-content event-with-icon">
            <MdOutlineMoneyOffCsred className="event-section-icon" size={20} />
            <p className="event-info">{event.cost}</p>
          </div>
        </section>
      )}
      {event.sponsors && event.sponsors.length > 0 && (
        <section className="event-section">
          <h2>Sponsors</h2>
          <div className="sponsors-grid">
            {event.sponsors.map((sponsor, index) => (
              <div key={index} className="sponsor-item">
                {sponsor.logo && (
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    className="sponsor-logo"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                )}
                <span className="sponsor-name">{sponsor.name}</span>
              </div>
            ))}
          </div>
        </section>
      )}{" "}
      {event.eventLink && (
        <section className="event-section">
          <h2>Link</h2>
          <div className="event-section-content event-with-icon">
            <IoLinkSharp className="event-section-icon" size={20} />
            <a
              href={event.eventLink}
              target="_blank"
              rel="noopener noreferrer"
              className="event-link"
            >
              {event.eventLink}
            </a>
          </div>
        </section>
      )}
      {event.notes && (
        <section className="event-section">
          <h2>Additional Info</h2>
          <div className="event-section-content">
            <p className="event-info">{event.notes}</p>
          </div>
        </section>
      )}
    </div>
  );
};

export default EventComponent;
