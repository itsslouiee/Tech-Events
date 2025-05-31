import React from "react";
import { Mail } from "lucide-react";
import Button from "../ui/Button";

function AdminsGrid({ data, currentAdminId }) {
  return (
    <div className="admin-panel-grid">
      {data.map((admin) => (
        <div key={admin.id} className="admin-panel-grid-item">
          <div className="admin-panel-grid-header">
            <div className="admin-panel-grid-avatar">
              {admin.image ? (
                <img
                  src={admin.image}
                  alt={admin.name}
                  className="admin-panel-grid-avatar-image"
                />
              ) : (
                admin.name.charAt(0)
              )}
            </div>
            <div className="admin-panel-grid-info">
              <div className="admin-panel-grid-name">{admin.name}</div>
              <div className="admin-panel-grid-email">
                <Mail className="admin-panel-icon" size={14} />
                <span>{admin.email}</span>
              </div>
            </div>
          </div>
          <div className="admin-panel-grid-actions">
            {admin.id !== currentAdminId && (
              <Button variant="destructive" size="sm">
                Delete
              </Button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default AdminsGrid;
