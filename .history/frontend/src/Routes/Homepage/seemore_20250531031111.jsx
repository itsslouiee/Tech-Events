import { useState, useEffect } from "react";
import OrgCard from "./orgcard";
import { getAllOrganizers } from "../../api/organizerApi";
import "./seemore.css";

function SeemoreModal({ open, onClose }) {
  const [organizers, setOrganizers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    setError(null);
    getAllOrganizers(sortBy)
      .then((data) => {
        setOrganizers(data);
      })
      .catch((err) => {
        console.error("Error fetching organizers:", err);
        setError("Failed to load organizers");
      })
      .finally(() => setLoading(false));
  }, [open, sortBy]);

  if (!open) return null;

  return (
    <div className="seemore-modal-overlay">
      <div className="seemore-modal-content">
        <button
          className="seemore-close-button"
          onClick={onClose}
          title="Close"
        >
          ×
        </button>
        <div className="seemore-sort-container">
          <span className="seemore-sort-label">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="seemore-sort-select"
          >
            <option value="name">Name (A-Z)</option>
            <option value="events">Number of Events</option>
            <option value="views">Popularity</option>
          </select>
        </div>
        <div className="seemore-organizers-list">
          {loading && (
            <div style={{ color: "#1e1b4b", textAlign: "center" }}>
              Loading...
            </div>
          )}
          {error && (
            <div style={{ color: "#dc3545", textAlign: "center" }}>{error}</div>
          )}
          {!loading && !error && organizers.length === 0 && (
            <div style={{ color: "#1e1b4b", textAlign: "center" }}>
              No organizers found
            </div>
          )}
          {!loading &&
            !error &&
            organizers.map((org) => (
              <OrgCard
                key={org._id}
                organizer={{
                  id: org._id,
                  name: org.organizationName,
                  logoUrl: org.logo,
                  eventCount: org.eventCount,
                  link: `/organizers/${org._id}`,
                }}
              />
            ))}
        </div>
      </div>
    </div>
  );
}

export default SeemoreModal;
