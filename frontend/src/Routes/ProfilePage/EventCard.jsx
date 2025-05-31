"use client";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Calendar,
  Clock,
  ExternalLink,
  ArrowRight,
  Trash2,
} from "lucide-react";
import { deleteEvent } from "../../services/eventService";

const EventCard = ({ event, isOwner = false }) => {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);
  const [imageStatus, setImageStatus] = useState("loading");

  useEffect(() => {
    if (event?.logo) {
      const img = new Image();
      img.onload = () => setImageStatus("loaded");
      img.onerror = () => {
        setImageStatus("error");
        setImageError(true);
      };
      img.src = event.logo;
    }
  }, [event?.logo]);

  if (!event) return null;

  const formattedDate = event.startDate
    ? new Date(event.startDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Date not specified";

  const handleViewEvent = (e) => {
    e.stopPropagation();
    navigate(`/event/${event._id}`);
  };

  return (
    <div className="event-card" onClick={handleViewEvent}>
      {/* Event Image */}
      <div className="event-image-container">
        {imageStatus === "loaded" ? (
          <img
            src={event.logo}
            alt={event.eventName || "Event"}
            className="event-image"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        ) : imageStatus === "error" ? (
          <div className="simple-no-image">No image available</div>
        ) : (
          <div className="image-loading">Loading...</div>
        )}
      </div>

      {/* Event Content */}
      <div className="event-card-content">
        <div className="event-card-header">
          <h3 className="event-title">{event.eventName || "Untitled Event"}</h3>
          {/* Only display status if the user is the owner */}
          {isOwner && (
            <span className={`event-status ${event.status || "pending"}`}>
              {event.status
                ? event.status.charAt(0).toUpperCase() + event.status.slice(1)
                : "Pending"}
            </span>
          )}
        </div>

        <div className="event-details">
          <div className="event-detail">
            <Calendar size={18} className="detail-icon" />
            <span className="detail-text">{formattedDate}</span>
          </div>

          {event.startTime && (
            <div className="event-detail">
              <Clock size={18} className="detail-icon" />
              <span className="detail-text">{event.startTime}</span>
            </div>
          )}

          <div className="event-detail">
            <MapPin size={18} className="detail-icon" />
            <span className="detail-text">
              {event.locationType === "Online"
                ? "Online Event"
                : event.city || "Location not specified"}
            </span>
          </div>

          {event.description && (
            <p className="event-description">{event.description}</p>
          )}
        </div>

        <div className="event-actions">
          {event.registrationLink && (
            <a
              href={event.registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="event-link"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={16} />
              Register
            </a>
          )}
          <button className="view-event-btn-new" onClick={handleViewEvent}>
            View Event
            <ArrowRight size={16} className="button-icon-right" />
          </button>
          {isOwner && (
            <button
              className="delete-event-btn"
              onClick={async (e) => {
                e.stopPropagation();
                if (!localStorage.getItem("authToken")) {
                  alert(
                    "You need to be logged in to delete events. Please log in first."
                  );
                  window.location.href = "/login";
                  return;
                }

                if (
                  window.confirm("Are you sure you want to delete this event?")
                ) {
                  try {
                    const response = await deleteEvent(event._id);
                    if (response.status === 200) {
                      window.location.reload();
                    } else if (response.data?.error) {
                      throw new Error(response.data.error);
                    } else {
                      throw new Error("Failed to delete event");
                    }
                  } catch (error) {
                    console.error("Error deleting event:", error);

                    // Check if the event was actually deleted
                    try {
                      const checkResponse = await fetch(
                        `http://localhost:5000/organizer/event/${event._id}`
                      );
                      if (checkResponse.status === 404) {
                        // Event was deleted successfully
                        alert("Event deleted successfully!");
                        window.location.reload();
                        return;
                      }
                    } catch (checkError) {
                      console.error("Error checking event:", checkError);
                    }

                    if (error.response?.data?.error) {
                      alert(error.response.data.error);
                    } else if (error.response?.status === 404) {
                      alert(
                        "This event cannot be found or you are not authorized to delete it"
                      );
                    } else if (error.response?.status === 401) {
                      alert("Access denied. Please log in again.");
                      // Redirect to login if token is invalid
                      window.location.href = "/login";
                    } else {
                      alert("Failed to delete event. Please try again.");
                    }
                  }
                }
              }}
            >
              <Trash2 size={16} className="mr-1" />
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCard;
