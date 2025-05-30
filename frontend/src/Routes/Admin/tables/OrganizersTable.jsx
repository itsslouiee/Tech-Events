import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import Button from "../ui/Button";
import Avatar from "../ui/Avatar";
import { useToast } from "../ui/Toast";
import { adminService } from "../../../api/adminService";

function OrganizersTable({ data }) {
  const { addToast } = useToast();
  const [deletingId, setDeletingId] = useState(null);
  const [organizers, setOrganizers] = useState(data);

  React.useEffect(() => {
    setOrganizers(data);
  }, [data]);

  // Handle delete organizer
  const handleDelete = async (id) => {
    try {
      setDeletingId(id);
      await adminService.deleteOrganizer(id);

      // Remove organizer from state
      setOrganizers((prevOrganizers) =>
        prevOrganizers.filter((org) => org.id !== id)
      );

      addToast({
        title: "Success",
        description: "Organizer deleted successfully",
      });
    } catch (error) {
      addToast({
        title: "Error",
        description: error.message || "Failed to delete organizer",
        variant: "destructive",
      });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="admin-panel-card">
      <div className="admin-panel-table-header">
        <div className="admin-panel-table-header-cell">Organization</div>
        <div className="admin-panel-table-header-cell">Email</div>
        <div className="admin-panel-table-header-cell">Location</div>
        <div className="admin-panel-table-header-cell">Date</div>
        <div className="admin-panel-table-header-cell">Actions</div>
      </div>
      {organizers.length === 0 ? (
        <div className="admin-panel-table-empty">No organizers found</div>
      ) : (
        <div className="admin-panel-table-body">
          {organizers.map((organizer) => (
            <div key={organizer.id} className="admin-panel-table-row">
              <div className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-content">
                  <div className="admin-panel-table-cell-image">
                    {organizer.logo ? (
                      <img
                        src={organizer.logo}
                        alt={organizer.name}
                        className="admin-panel-table-cell-image"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "";
                          e.target.parentElement.classList.add(
                            "admin-panel-table-cell-image-fallback"
                          );
                          e.target.parentElement.innerHTML = `<span class="admin-panel-table-cell-image-text">${organizer.name.charAt(
                            0
                          )}</span>`;
                        }}
                      />
                    ) : (
                      <span className="admin-panel-table-cell-image-text">
                        {organizer.name.charAt(0)}
                      </span>
                    )}
                  </div>
                  <span className="admin-panel-table-cell-text">
                    {organizer.name}
                  </span>
                </div>
              </div>
              <div className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-text">
                  {organizer.email}
                </div>
              </div>
              <div className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-text">
                  {organizer.location}
                </div>
              </div>
              <div className="admin-panel-table-cell">
                <div className="admin-panel-table-cell-text">
                  {organizer.date}
                </div>
              </div>
              <div className="admin-panel-table-cell">
                <Button
                  onClick={() => handleDelete(organizer.id)}
                  variant="destructive"
                  disabled={deletingId === organizer.id}
                >
                  {deletingId === organizer.id ? (
                    <>
                      <Loader2 className="admin-panel-icon-spin" />
                      Deleting...
                    </>
                  ) : (
                    "Delete"
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrganizersTable;
