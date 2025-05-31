import React, { useState, useEffect } from "react";
import "./EventDetail.css";
import { Bs1CircleFill, Bs2CircleFill, Bs3CircleFill } from "react-icons/bs";
import { IoLinkSharp, IoLocationSharp } from "react-icons/io5";
import { MdOutlineMoneyOffCsred } from "react-icons/md";
import { GiSandsOfTime } from "react-icons/gi";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function EventDetail() {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { eventId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    const abortController = new AbortController();

    const fetchEventDetails = async () => {
      if (!eventId) {
        setError("No event ID provided");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `http://localhost:5000/public/event/${eventId}`,
          {
            signal: abortController.signal,
          }
        );

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(
            errorData.error ||
              `Error: ${response.status} - ${response.statusText}`
          );
        }

        const data = await response.json();
        if (isMounted) {
          setEvent(data);
        }
      } catch (err) {
        if (err.name === "AbortError") {
          console.log("Request was aborted");
        } else if (isMounted) {
          console.error("Error fetching event:", err);
          setError(
            err.message ||
              "Failed to fetch event details. Please try again later."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchEventDetails();

    return () => {
      isMounted = false;
      abortController.abort();
    };
  }, [eventId]);

  const handleBack = () => {
    const savedPosition = sessionStorage.getItem("scrollPosition");
    if (savedPosition) {
      sessionStorage.removeItem("scrollPosition");
      navigate(-1);
      // Use setTimeout to ensure navigation happens before scrolling
      setTimeout(() => {
        window.scrollTo(0, parseInt(savedPosition));
      }, 100);
    } else {
      navigate(-1);
    }
  };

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
    if (!dateString) return "";
    const options = { day: "2-digit", month: "2-digit", year: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  // Get place text helper
  const getPlaceText = (place) => {
    switch (place) {
      case 1:
        return "First";
      case 2:
        return "Second";
      case 3:
        return "Third";
      default:
        return `${place}th`;
    }
  };

  return (
    <div className="event-detail-container">
      <button className="back-button" onClick={handleBack}>
        <ArrowLeft size={20} />
        Back
      </button>
      <div className="event-header">
        <div className="event-organizername">
          {event.basicInfo?.eventLogo && (
            <img
              src={event.basicInfo.eventLogo}
              alt={event.basicInfo.title}
              className="event-logo"
              onError={(e) => (e.target.src = "/images/placeholder.png")}
            />
          )}
          <h1 className="event-name">{event.basicInfo?.title}</h1>
        </div>
        <div className="event-tags">
          {(event.basicInfo?.organizer || event.basicInfo?.organizerLogo) && (
            <div className="event-tag event-organizer">
              {event.basicInfo?.organizer && (
                <div>Organized by {event.basicInfo.organizer}</div>
              )}
              {event.basicInfo?.organizerLogo && (
                <img
                  src={event.basicInfo.organizerLogo}
                  alt={`${event.basicInfo.organizer} logo`}
                  className="organizer-logo"
                  onError={(e) => (e.target.src = "/images/avatar.png")}
                />
              )}
            </div>
          )}
          {event.basicInfo?.startDate && (
            <div className="event-tag event-date">
              AT {formatDate(event.basicInfo.startDate)}
            </div>
          )}
        </div>
        <div className="event-badges">
          {/* Tech Fields */}
          {Array.isArray(event.details?.techField)
            ? event.details.techField.filter(Boolean).map((field, idx) => (
                <div key={"techField-" + idx} className="event-badge">
                  {field}
                </div>
              ))
            : event.details?.techField && (
                <div className="event-badge">{event.details.techField}</div>
              )}
          {/* Location Type */}
          {event.details?.locationType && (
            <div className="event-badge">{event.details.locationType}</div>
          )}
          {/* Cost */}
          {event.registration?.cost && (
            <div className="event-badge">
              {event.registration.cost === "Free" ||
              event.registration.cost === 0
                ? "Free"
                : "Paid"}
            </div>
          )}
          {/* Categories */}
          {Array.isArray(event.details?.category)
            ? event.details.category.filter(Boolean).map((cat, idx) => (
                <div
                  key={"cat-" + idx}
                  className={`event-badge category-badge ${cat.toLowerCase()}-badge`}
                >
                  {cat}
                </div>
              ))
            : event.details?.category && (
                <div
                  className={`event-badge category-badge ${(
                    event.details.category || ""
                  ).toLowerCase()}-badge`}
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
      {/* Location: Only show if Onsite and city is present */}
      {event.details?.locationType === "ON-Site" && event.details?.city && (
        <section className="event-section">
          <h2>Location</h2>
          <div className="event-section-content event-with-icon">
            <IoLocationSharp className="event-section-icon" size={20} />
            <p className="event-info">{event.details.city}</p>
          </div>
        </section>
      )}
      {/* Deadline: Always show */}
      <section className="event-section">
        <h2>Deadline</h2>
        <div className="event-section-content event-with-icon">
          <GiSandsOfTime className="event-section-icon" size={20} />
          <p className="event-info">
            {formatDate(event.registration?.deadline)}
          </p>
        </div>
      </section>
      {/* Prizes: Only show if there are prizes */}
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
                <p>{`${getPlaceText(index + 1)} Place: ${prize}`}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      {/* Cost: Only show amount if Paid */}
      {event.registration?.cost === "Paid" &&
        event.registration?.amount > 0 && (
          <section className="event-section">
            <h2>Cost</h2>
            <div className="event-section-content event-with-icon">
              <MdOutlineMoneyOffCsred
                className="event-section-icon"
                size={20}
              />
              <p className="event-info">{event.registration.amount}</p>
            </div>
          </section>
        )}
      {/* Sponsors: Only show if there are sponsors */}
      {event.sponsors && event.sponsors.length > 0 && (
        <section className="event-section">
          <h2>Sponsors</h2>
          <div className="sponsors-grid">
            {event.sponsors.map((sponsor, index) => (
              <div key={index} className="sponsor-item">
                {sponsor.sponsorLogo && (
                  <img
                    src={sponsor.sponsorLogo}
                    alt={sponsor.sponsorName}
                    className="sponsor-logo"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                )}
                <span className="sponsor-name">{sponsor.sponsorName}</span>
              </div>
            ))}
          </div>
        </section>
      )}
      {/* Registration Link: Always show */}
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
      {/* Additional Info: Only show if present and not empty */}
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
