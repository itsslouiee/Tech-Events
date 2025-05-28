import React, { useState } from "react";
import { FileText, Loader2, Eye } from "lucide-react";
import Button from "../ui/Button";
import { useToast } from "../ui/Toast";

function OrganizersSubmissionTable({ data, onApprove, onReject }) {
  const { addToast } = useToast();
  const [processingId, setProcessingId] = useState(null);

  // Handle approve submission
  const handleApprove = async (id) => {
    try {
      setProcessingId(`approve-${id}`);
      await onApprove(id);
    } catch (error) {
      addToast({
        title: "Error",
        description: error.message || "Failed to approve submission",
        variant: "destructive",
      });
    } finally {
      setProcessingId(null);
    }
  };

  // Handle reject submission
  const handleReject = async (id) => {
    try {
      setProcessingId(`reject-${id}`);
      await onReject(id);
    } catch (error) {
      addToast({
        title: "Error",
        description: error.message || "Failed to reject submission",
        variant: "destructive",
      });
    } finally {
      setProcessingId(null);
    }
  };

  // Handle document preview
  const handleDocumentPreview = (url) => {
    if (!url) {
      addToast({
        title: "Error",
        description: "No document available",
        variant: "destructive",
      });
      return;
    }
    window.open(url, "_blank");
  };

  return (
    <div className="admin-panel-card">
      <div className="admin-panel-table-header">
        <div className="admin-panel-table-header-cell">Name</div>
        <div className="admin-panel-table-header-cell">Email</div>
        <div className="admin-panel-table-header-cell">Location</div>
        <div className="admin-panel-table-header-cell">Date</div>
        <div className="admin-panel-table-header-cell">Document</div>
        <div className="admin-panel-table-header-cell">Actions</div>
      </div>
      {data.length === 0 ? (
        <div className="admin-panel-table-empty">No submissions found</div>
      ) : (
        <div className="admin-panel-table-body">
          {data.map((submission) => (
            <div key={submission.id} className="admin-panel-table-row">
              <div className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-text">
                  {submission.name}
                </div>
              </div>
              <div className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-text">
                  {submission.email}
                </div>
              </div>
              <div className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-text">
                  {submission.location}
                </div>
              </div>
              <div className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-text">
                  {submission.date}
                </div>
              </div>
              <div className="admin-panel-table-cell">
                <Button
                  variant="ghost"
                  size="icon"
                  className="admin-panel-btn-icon"
                  onClick={() => handleDocumentPreview(submission.documentUrl)}
                >
                  <Eye className="admin-panel-icon" />
                </Button>
              </div>
              <div className="admin-panel-table-cell">
                <div className="admin-panel-table-actions">
                  <Button
                    onClick={() => handleApprove(submission.id)}
                    disabled={
                      processingId === `approve-${submission.id}` ||
                      processingId === `reject-${submission.id}`
                    }
                    variant="success"
                  >
                    {processingId === `approve-${submission.id}` ? (
                      <Loader2 className="admin-panel-icon-spin" />
                    ) : (
                      "Approve"
                    )}
                  </Button>
                  <Button
                    onClick={() => handleReject(submission.id)}
                    disabled={
                      processingId === `approve-${submission.id}` ||
                      processingId === `reject-${submission.id}`
                    }
                    variant="destructive"
                  >
                    {processingId === `reject-${submission.id}` ? (
                      <Loader2 className="admin-panel-icon-spin" />
                    ) : (
                      "Reject"
                    )}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrganizersSubmissionTable;
