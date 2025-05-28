import React, { useState } from "react";
import { useToast } from "../ui/Toast";
import { adminService } from "../../api/adminService";
import { Loader2 } from "lucide-react";
import Button from "../ui/Button";

const EventsSubmissionTable = ({ submissions, onSubmissionUpdated }) => {
  const [processingId, setProcessingId] = useState(null);
  const { addToast } = useToast();

  const handleApprove = async (id) => {
    try {
      setProcessingId(`approve-${id}`);
      const response = await adminService.approveEvent(id);

      if (response.data.success) {
        addToast({
          title: "Success",
          description: response.data.message || "Event approved successfully",
          status: "success",
        });
        onSubmissionUpdated(id);
      } else {
        throw new Error(response.data.error || "Failed to approve event");
      }
    } catch (error) {
      addToast({
        title: "Error",
        description: error.message || "Failed to approve event",
        status: "error",
      });
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (id) => {
    try {
      setProcessingId(`reject-${id}`);
      const response = await adminService.rejectEvent(id);

      if (response.data.success) {
        addToast({
          title: "Success",
          description: response.data.message || "Event rejected successfully",
          status: "success",
        });
        onSubmissionUpdated(id);
      } else {
        throw new Error(response.data.error || "Failed to reject event");
      }
    } catch (error) {
      addToast({
        title: "Error",
        description: error.message || "Failed to reject event",
        status: "error",
      });
    } finally {
      setProcessingId(null);
    }
  };

  const getLocation = (submission) => {
    if (!submission) return "Not specified";

    if (submission.locationType === "Online") {
      return "Online";
    }

    if (submission.locationType === "Onsite" && submission.city) {
      return submission.city;
    }

    return "Not specified";
  };

  return (
    <div className="admin-panel-table-container">
      <table className="admin-panel-table">
        <thead>
          <tr className="admin-panel-table-header">
            <th className="admin-panel-table-header-cell">Event Name</th>
            <th className="admin-panel-table-header-cell">Organization</th>
            <th className="admin-panel-table-header-cell">Category</th>
            <th className="admin-panel-table-header-cell">Location</th>
            <th className="admin-panel-table-header-cell">Date & Time</th>
            <th className="admin-panel-table-header-cell">Actions</th>
          </tr>
        </thead>
        <tbody className="admin-panel-table-body">
          {submissions.map((submission) => (
            <tr key={submission._id} className="admin-panel-table-row">
              <td className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-content">
                  {submission.logo && (
                    <img
                      src={submission.logo}
                      alt={submission.eventName}
                      className="admin-panel-table-cell-image"
                    />
                  )}
                  <div className="admin-panel-table-cell-text">
                    {submission.eventName}
                  </div>
                </div>
              </td>
              <td className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-text">
                  {submission.organizerId?.organizationName || "Not specified"}
                </div>
              </td>
              <td className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-text">
                  {submission.category}
                </div>
              </td>
              <td className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-text">
                  {getLocation(submission)}
                </div>
                {submission.organizerName && (
                  <div className="admin-panel-table-cell-text-secondary">
                    Organizer: {submission.organizerName}
                  </div>
                )}
              </td>
              <td className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-text">
                  {submission.startDate}
                </div>
                {submission.endDate && (
                  <div className="admin-panel-table-cell-text-secondary">
                    to {submission.endDate}
                  </div>
                )}
              </td>
              <td className="admin-panel-table-cell">
                <div className="admin-panel-table-actions">
                  <Button
                    onClick={() => handleApprove(submission._id)}
                    disabled={
                      processingId === `approve-${submission._id}` ||
                      processingId === `reject-${submission._id}`
                    }
                    variant="success"
                  >
                    {processingId === `approve-${submission._id}` ? (
                      <>
                        <Loader2 className="admin-panel-icon-spin" />
                        Processing...
                      </>
                    ) : (
                      "Approve"
                    )}
                  </Button>
                  <Button
                    onClick={() => handleReject(submission._id)}
                    disabled={
                      processingId === `approve-${submission._id}` ||
                      processingId === `reject-${submission._id}`
                    }
                    variant="destructive"
                  >
                    {processingId === `reject-${submission._id}` ? (
                      <>
                        <Loader2 className="admin-panel-icon-spin" />
                        Processing...
                      </>
                    ) : (
                      "Reject"
                    )}
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EventsSubmissionTable;
