import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import EventsSubmissionTable from "../components/tables/EventsSubmissionTable";
import { adminService } from "../api/adminService";
import { useToast } from "../components/ui/Toast";
import debounce from "lodash/debounce";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";

function EventsSubmission() {
  const [search, setSearch] = useState("");
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const fetchSubmissions = async (searchQuery = "") => {
    try {
      setLoading(true);
      let response;
      if (searchQuery) {
        response = await adminService.searchEvents(searchQuery);
      } else {
        response = await adminService.getPendingEvents();
      }

      if (!response.success) {
        throw new Error(
          response.message || "Failed to fetch event submissions"
        );
      }

      const mappedSubmissions = response.data.map((submission) => ({
        _id: submission._id,
        eventName: submission.eventName,
        category: submission.category,
        logo: submission.logo,
        locationType: submission.locationType,
        city: submission.city,
        verificationDoc: submission.verificationDoc,
        startDate: submission.startDate
          ? new Date(submission.startDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })
          : "Not specified",
        endDate: submission.endDate
          ? new Date(submission.endDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })
          : null,
        organizerId: submission.organizerId,
      }));

      setSubmissions(mappedSubmissions);
    } catch (error) {
      console.error("Error fetching submissions:", error);
      addToast({
        title: "Error",
        description: error.message || "Failed to fetch event submissions",
        status: "error",
      });
      setSubmissions([]);
    } finally {
      setLoading(false);
    }
  };

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((query) => {
      fetchSubmissions(query);
    }, 500),
    []
  );

  useEffect(() => {
    fetchSubmissions();
  }, []);

  useEffect(() => {
    if (search) {
      debouncedSearch(search);
    } else {
      fetchSubmissions();
    }
  }, [search]);

  const handleSubmissionUpdated = (updatedId) => {
    setSubmissions((prevSubmissions) =>
      prevSubmissions.filter((submission) => submission._id !== updatedId)
    );
  };

  return (
    <div className="admin-panel-page">
      <div className="admin-panel-page-header">
        <h1 className="admin-panel-page-title">Events Submission</h1>
        <div className="admin-panel-page-actions">
          <div className="admin-panel-search">
            <div className="admin-panel-search-icon">
              <Search className="admin-panel-icon" />
            </div>
            <Input
              type="search"
              placeholder="Search submissions..."
              className="admin-panel-search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Link to="/admin/events" className="admin-panel-link">
            See all Events
          </Link>
        </div>
      </div>
      <Card className="admin-panel-page-content">
        {loading ? (
          <div className="admin-panel-loading">
            <div className="admin-panel-spinner"></div>
          </div>
        ) : (
          <EventsSubmissionTable
            submissions={submissions}
            onSubmissionUpdated={handleSubmissionUpdated}
          />
        )}
      </Card>
    </div>
  );
}

export default EventsSubmission;
