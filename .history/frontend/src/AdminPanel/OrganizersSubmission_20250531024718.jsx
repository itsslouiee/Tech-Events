import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import OrganizersSubmissionTable from "../components/tables/OrganizersSubmissionTable";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { adminService } from "../api/adminService";
import { useToast } from "../components/ui/Toast";
import Card from "../components/ui/Card";

function OrganizersSubmission() {
  const [search, setSearch] = useState("");
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const fetchSubmissions = async () => {
    try {
      setLoading(true);
      console.log("Fetching pending registrations..."); // Debug log
      const response = await adminService.getPendingRegistrations();
      console.log("API Response:", response); // Debug log

      if (response && response.organizers) {
        console.log("Processing organizers:", response.organizers); // Debug log
        const mappedData = response.organizers.map((org) => {
          console.log("Processing organizer:", org); // Debug log
          return {
            id: org._id,
            name: org.organizationName,
            email: org.email,
            location: org.location || "N/A",
            date: new Date(org.createdAt).toLocaleDateString(),
            documentUrl: org.verificationDoc,
            status: org.status,
          };
        });
        console.log("Mapped data:", mappedData); // Debug log
        setSubmissions(mappedData);
      } else {
        console.error("Invalid response format:", response);
        addToast({
          title: "Error",
          description: "Invalid response format from server",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error fetching submissions:", error);
      addToast({
        title: "Error",
        description: error.message || "Failed to fetch submissions",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log("Component mounted, fetching submissions..."); // Debug log
    fetchSubmissions();
  }, []);

  const handleApprove = async (id) => {
    try {
      console.log("Approving organizer:", id); // Debug log
      await adminService.approveRegistration(id);
      await fetchSubmissions(); // Refresh the list
      addToast({
        title: "Success",
        description: "Organizer approved successfully",
      });
    } catch (error) {
      console.error("Error approving organizer:", error);
      addToast({
        title: "Error",
        description: error.message || "Failed to approve organizer",
        variant: "destructive",
      });
    }
  };

  const handleReject = async (id) => {
    try {
      console.log("Rejecting organizer:", id); // Debug log
      await adminService.rejectRegistration(id);
      await fetchSubmissions(); // Refresh the list
      addToast({
        title: "Success",
        description: "Organizer rejected successfully",
      });
    } catch (error) {
      console.error("Error rejecting organizer:", error);
      addToast({
        title: "Error",
        description: error.message || "Failed to reject organizer",
        variant: "destructive",
      });
    }
  };

  const filteredSubmissions = submissions.filter(
    (submission) =>
      submission.name.toLowerCase().includes(search.toLowerCase()) ||
      submission.email.toLowerCase().includes(search.toLowerCase()) ||
      submission.location.toLowerCase().includes(search.toLowerCase()) ||
      submission.date.includes(search)
  );

  console.log("Current submissions:", submissions); // Debug log
  console.log("Filtered submissions:", filteredSubmissions); // Debug log

  return (
    <div className="admin-panel-page">
      <div className="admin-panel-page-header">
        <h1 className="admin-panel-page-title">Organizers Submission</h1>
        <div className="admin-panel-page-actions">
          <div className="admin-panel-search">
            <div className="admin-panel-search-icon">
              <Search className="admin-panel-icon" />
            </div>
            <Input
              type="search"
              placeholder="Search"
              className="admin-panel-search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Link to="/admin/organizers">
            <Button variant="link" className="admin-panel-link">
              See all Organizers
            </Button>
          </Link>
        </div>
      </div>
      <Card className="admin-panel-page-content">
        {loading ? (
          <div className="admin-panel-loading">
            <div className="admin-panel-spinner"></div>
          </div>
        ) : submissions.length === 0 ? (
          <div className="admin-panel-empty-state">
            No pending submissions found
          </div>
        ) : (
          <OrganizersSubmissionTable
            data={filteredSubmissions}
            onApprove={handleApprove}
            onReject={handleReject}
          />
        )}
      </Card>
    </div>
  );
}

export default OrganizersSubmission;
