import React, { useState, useEffect } from "react";
import "./EventDetail.css";
import { Bs1CircleFill, Bs2CircleFill, Bs3CircleFill } from "react-icons/bs";
import { IoLinkSharp, IoLocationSharp } from "react-icons/io5";
import { MdOutlineMoneyOffCsred } from "react-icons/md";
import { GiSandsOfTime } from "react-icons/gi";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function EventDetail() {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    // Create a cancel token source
    const cancelTokenSource = axios.CancelToken.source();

    const fetchEventDetails = async () => {
      try {
        console.log(`Fetching event with ID: ${id}`);

        const response = await axios.get(
          `http://localhost:5000//public/event/:id${id}`,
          {
            cancelToken: cancelTokenSource.token,
          }
        );

        console.log("Event data received:", response.data);
        setEvent(response.data);
      } catch (err) {
        if (axios.isCancel(err)) {
          console.log("Request was canceled:", err.message);
        } else {
          console.error("Error fetching event:", err);
          // Get the appropriate error message
          const errorMessage = err.response
            ? `Error: ${err.response.status} - ${
                err.response.data.error || err.response.statusText
              }`
            : "Failed to connect to the server. Please check your connection.";

          setError(errorMessage);
        }
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchEventDetails();
    }

    // Cleanup function to cancel request if component unmounts
    return () => {
      cancelTokenSource.cancel("Component unmounted");
    };
  }, [id]);

  if (loading) {
    return <div className="loading">Loading event details...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!event) {
    return <div className="error">Event not found</div>;
  }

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

  return (
    <div className="event-detail-container">
      <div className="event-header">
        <div className="event-organizername">
          {event.basicInfo?.eventLogo && (
            <img
              src={event.basicInfo.eventLogo}
              alt={event.basicInfo.title}
              className="event-logo"
            />
          )}
          <h1 className="event-name">{event.basicInfo?.title}</h1>
        </div>
        <div className="event-tags">
          <div className="event-tag event-organizer">
            <div>Organized by {event.basicInfo?.organizer}</div>
            {event.basicInfo?.organizerLogo && (
              <img
                src={event.basicInfo.organizerLogo}
                alt={`${event.basicInfo.organizer} logo`}
                className="organizer-logo"
              />
            )}
          </div>
          <div className="event-tag event-date">
            AT {formatDate(event.basicInfo?.startDate)}
          </div>
        </div>
        <div className="event-badges">
          <div className="event-badge">{event.details?.techField}</div>
          <div className="event-badge">{event.details?.locationType}</div>
          <div className="event-badge">
            {event.registration?.cost === 0 ? "free" : "paying"}
          </div>
          {event.details?.category && (
            <div
              className={`event-badge category-badge ${event.details.category.toLowerCase()}-badge`}
            >
              {event.details.category}
            </div>
          )}
        </div>
      </div>
      <section className="event-section">
        <h2>Description</h2>
        <div className="event-section-content">
          <p className="event-info">{event.details?.description}</p>
        </div>
      </section>
      {event.details?.locationType === "ON-Site" && event.details?.city && (
        <section className="event-section">
          <h2>Location</h2>
          <div className="event-section-content event-with-icon">
            <IoLocationSharp className="event-section-icon" size={20} />
            <p className="event-info">{event.details.city}</p>
          </div>
        </section>
      )}
      <section className="event-section">
        <h2>Deadline</h2>
        <div className="event-section-content event-with-icon">
          <GiSandsOfTime className="event-section-icon" size={20} />
          <p className="event-info">
            {formatDate(event.registration?.deadline)}
          </p>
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
                <p>{`${getPlaceText(index + 1)} place : ${prize}`}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      {event.registration?.cost > 0 && (
        <section className="event-section">
          <h2>Cost</h2>
          <div className="event-section-content event-with-icon">
            <MdOutlineMoneyOffCsred className="event-section-icon" size={20} />
            <p className="event-info">{event.registration.amount}</p>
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
      )}
      {event.registration?.link && (
        <section className="event-section">
          <h2>Registration Link</h2>
          <div className="event-section-content event-with-icon">
            <IoLinkSharp className="event-section-icon" size={20} />
            <a
              href={event.registration.link}
              target="_blank"
              rel="noopener noreferrer"
              className="event-link"
            >
              {event.registration.link}
            </a>
          </div>
        </section>
      )}
      {event.additionalInfo && event.additionalInfo.trim() !== "" && (
        <section className="event-section">
          <h2>Additional Info</h2>
          <div className="event-section-content">
            <p className="event-info">{event.additionalInfo}</p>
          </div>
        </section>
      )}
    </div>
  );
}
