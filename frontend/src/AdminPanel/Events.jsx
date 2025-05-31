import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import EventsTable from "../components/tables/EventsTable";
import { adminService } from "../api/adminService";
import { useToast } from "../components/ui/Toast";
import debounce from "lodash/debounce";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";

function Events() {
  const [search, setSearch] = useState("");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const fetchEvents = async (searchQuery = "") => {
    try {
      setLoading(true);
      let response;
      if (searchQuery) {
        response = await adminService.searchEvents(searchQuery);
      } else {
        response = await adminService.getApprovedEvents();
      }

      if (!response.success) {
        throw new Error(response.message || "Failed to fetch events");
      }

      const mappedEvents = response.data.map((event) => ({
        _id: event._id,
        eventName: event.eventName,
        category: event.category,
        logo: event.logo,
        locationType: event.locationType,
        city: event.city,
        startDate: event.startDate
          ? new Date(event.startDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })
          : "Not specified",
        endDate: event.endDate
          ? new Date(event.endDate).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })
          : null,
        organizerId: event.organizerId,
      }));

      setEvents(mappedEvents);
    } catch (error) {
      console.error("Error fetching events:", error);
      addToast({
        title: "Error",
        description: error.message || "Failed to fetch events",
        status: "error",
      });
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((query) => {
      fetchEvents(query);
    }, 500),
    []
  );

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    if (search) {
      debouncedSearch(search);
    } else {
      fetchEvents();
    }
  }, [search]);

  const handleEventDeleted = (deletedId) => {
    setEvents((prevEvents) =>
      prevEvents.filter((event) => event._id !== deletedId)
    );
  };

  return (
    <div className="admin-panel-page">
      <div className="admin-panel-page-header">
        <h1 className="admin-panel-page-title">Events</h1>
        <div className="admin-panel-page-actions">
          <div className="admin-panel-search">
            <div className="admin-panel-search-icon">
              <Search className="admin-panel-icon" />
            </div>
            <Input
              type="search"
              placeholder="Search events..."
              className="admin-panel-search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Link to="/admin/events-submission" className="admin-panel-link">
            See Submissions
          </Link>
        </div>
      </div>
      <Card className="admin-panel-page-content">
        {loading ? (
          <div className="admin-panel-loading">
            <div className="admin-panel-spinner"></div>
          </div>
        ) : (
          <EventsTable events={events} onEventDeleted={handleEventDeleted} />
        )}
      </Card>
    </div>
  );
}

export default Events;
