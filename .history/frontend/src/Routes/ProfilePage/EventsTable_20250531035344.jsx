"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, X, Pencil } from "lucide-react";
import { cancelEvent } from "../../services/eventService";
import { useNavigate } from "react-router-dom";

const EventsTable = ({ events, isLoading, error, refreshEvents }) => {
  const navigate = useNavigate();
  const [notification, setNotification] = useState({
    show: false,
    type: "",
    message: "",
  });
  const [isCanceling, setIsCanceling] = useState(false);

  const handleCancelEvent = async (eventId) => {
    console.log("Cancel button clicked for event:", eventId);
    setIsCanceling(true);
    try {
      await cancelEvent(eventId);
      setNotification({
        show: true,
        type: "success",
        message: "Event canceled successfully",
      });
      // Refresh the events list after successful cancellation
      if (refreshEvents) {
        refreshEvents();
      }
    } catch (error) {
      setNotification({
        show: true,
        type: "error",
        message: "Error canceling event",
      });
    } finally {
      setIsCanceling(false);
    }
  };

  if (isLoading) {
    return (
      <div className="events-loading">
        <div className="loading-spinner"></div>
        <p>Loading events...</p>
      </div>
    );
  }

  if (error) {
    return <div className="events-error">Error loading events: {error}</div>;
  }

  if (!events || events.length === 0) {
    return <div className="no-events">No events found.</div>;
  }

  return (
    <div className="events-table-container">
      <style jsx>{`
        .actions-container {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          width: 100%;
          min-width: 100px;
          padding: 8px;
        }

        .edit-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 8px;
          border: 2px solid #4338ca;
          cursor: pointer;
          transition: all 0.2s ease;
          background: white;
          color: #4338ca;
          box-shadow: 0 2px 4px rgba(67, 56, 202, 0.1);
        }

        .edit-button:hover {
          background: linear-gradient(145deg, #4338ca, #3b32a3);
          border-color: #3b32a3;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(67, 56, 202, 0.2);
        }

        .edit-button:active {
          transform: translateY(0);
          box-shadow: 0 2px 4px rgba(67, 56, 202, 0.1);
        }

        .cancel-button {
          display: flex !important;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 8px;
          border: 2px solid #ef4444;
          cursor: pointer;
          transition: all 0.2s;
          background-color: #ef4444 !important;
          color: white !important;
          font-weight: bold;
          box-shadow: 0 2px 4px rgba(239, 68, 68, 0.3);
        }

        .cancel-button:hover {
          background-color: #dc2626 !important;
          border-color: #dc2626;
          transform: scale(1.05);
        }

        .cancel-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          background-color: #f9fafb !important;
          color: #9ca3af !important;
          border-color: #e5e7eb;
          transform: none;
        }
      `}</style>

      {/* Notification */}
      {notification.show && (
        <div className={`notification ${notification.type}`}>
          {notification.type === "success" ? (
            <CheckCircle2 size={20} />
          ) : (
            <AlertTriangle size={20} />
          )}
          <span>{notification.message}</span>
        </div>
      )}

      <table className="events-table">
        <thead>
          <tr>
            <th>Event Name</th>
            <th>Category</th>
            <th>Tech Field</th>
            <th>Location</th>
            <th>Cost</th>
            <th>Status</th>
            <th style={{ visibility: "hidden" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr key={event._id} className={event.status}>
              <td className="event-name">
                {event.eventName || "Untitled Event"}
              </td>
              <td>{event.category || "N/A"}</td>
              <td>
                {(Array.isArray(event.techField)
                  ? event.techField[0]
                  : event.techField) || "N/A"}
              </td>
              <td>
                {event.locationType === "Online"
                  ? "Online"
                  : event.city || "N/A"}
              </td>
              <td>
                {event.cost === "Paid" ? `$${event.amount || "0"}` : "Free"}
              </td>
              <td>
                <span className={`status-badge ${event.status || "pending"}`}>
                  {(event.status || "pending").charAt(0).toUpperCase() +
                    (event.status || "pending").slice(1)}
                </span>
              </td>
              <td className="actions-container">
                {(event.status === "pending" || !event.status) && (
                  <button
                    className="edit-button"
                    onClick={() => navigate(`/form?eventId=${event._id}`)}
                    title="Edit event"
                  >
                    <Pencil size={16} />
                  </button>
                )}
                {event.status !== "approved" && (
                  <button
                    className="cancel-button"
                    onClick={() => handleCancelEvent(event._id)}
                    disabled={isCanceling || event.status === "canceled"}
                    title="Cancel event"
                  >
                    <X size={18} />
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EventsTable;
