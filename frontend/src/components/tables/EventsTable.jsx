import React, { useState } from "react";
import { useToast } from "../ui/Toast";
import { adminService } from "../../api/adminService";

const EventsTable = ({ events, onEventDeleted }) => {
  const [processingId, setProcessingId] = useState(null);
  const { addToast } = useToast();

  const handleDelete = async (id) => {
    try {
      setProcessingId(id);
      const response = await adminService.deleteEvent(id);

      if (response.data.success) {
        addToast({
          title: "Success",
          description: response.data.message || "Event deleted successfully",
          status: "success",
        });
        onEventDeleted(id);
      } else {
        throw new Error(response.data.error || "Failed to delete event");
      }
    } catch (error) {
      addToast({
        title: "Error",
        description: error.message || "Failed to delete event",
        status: "error",
      });
    } finally {
      setProcessingId(null);
    }
  };

  const getLocation = (event) => {
    if (!event) return "Not specified";

    if (event.locationType === "Online") {
      return "Online";
    }

    if (event.locationType === "Onsite" && event.city) {
      return event.city;
    }

    return "Not specified";
  };

  return (
    <div className="admin-panel-table-container">
      <table className="admin-panel-table">
        <thead>
          <tr className="admin-panel-table-header">
            <th className="admin-panel-table-header-cell">Event Name</th>
            <th className="admin-panel-table-header-cell">Category</th>
            <th className="admin-panel-table-header-cell">Location</th>
            <th className="admin-panel-table-header-cell">Date & Time</th>
            <th className="admin-panel-table-header-cell">Actions</th>
          </tr>
        </thead>
        <tbody className="admin-panel-table-body">
          {events.map((event) => (
            <tr key={event._id} className="admin-panel-table-row">
              <td className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-content">
                  {event.logo && (
                    <img
                      src={event.logo}
                      alt={event.eventName}
                      className="admin-panel-table-cell-image"
                    />
                  )}
                  <div className="admin-panel-table-cell-text">
                    {event.eventName}
                  </div>
                </div>
              </td>
              <td className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-text">
                  {event.category}
                </div>
              </td>
              <td className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-text">
                  {getLocation(event)}
                </div>
              </td>
              <td className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-text">
                  {event.startDate}
                </div>
                {event.endDate && (
                  <div className="admin-panel-table-cell-text-secondary">
                    to {event.endDate}
                  </div>
                )}
              </td>
              <td className="admin-panel-table-cell">
                <button
                  onClick={() => handleDelete(event._id)}
                  disabled={processingId === event._id}
                  className={`admin-panel-btn admin-panel-btn-destructive ${
                    processingId === event._id ? "admin-panel-btn-disabled" : ""
                  }`}
                >
                  {processingId === event._id ? "Deleting..." : "Delete"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EventsTable;
