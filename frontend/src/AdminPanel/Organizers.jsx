import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import OrganizersTable from "../components/tables/OrganizersTable";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { adminService } from "../api/adminService";
import { useToast } from "../components/ui/Toast";
import Card from "../components/ui/Card";

function Organizers() {
  const [search, setSearch] = useState("");
  const [organizers, setOrganizers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const fetchOrganizers = async () => {
    try {
      setLoading(true);
      const response = await adminService.getApprovedOrganizers();
      const mappedData = response.organizers.map((org) => ({
        id: org._id,
        name: org.organizationName,
        email: org.email,
        location: org.location || "N/A",
        logo: org.logo,
        date: new Date(org.updatedAt).toLocaleDateString(),
      }));
      setOrganizers(mappedData);
    } catch (error) {
      addToast({
        title: "Error",
        description: error.message || "Failed to fetch organizers",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrganizers();
  }, []);

  const filteredOrganizers = organizers.filter(
    (organizer) =>
      organizer.name.toLowerCase().includes(search.toLowerCase()) ||
      organizer.email.toLowerCase().includes(search.toLowerCase()) ||
      organizer.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-panel-page">
      <div className="admin-panel-page-header">
        <h1 className="admin-panel-page-title">Organizers</h1>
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
          <Link to="/admin/organizers-submission">
            <Button variant="link" className="admin-panel-link">
              See Submissions
            </Button>
          </Link>
        </div>
      </div>
      <Card className="admin-panel-page-content">
        {loading ? (
          <div className="admin-panel-loading">
            <div className="admin-panel-spinner"></div>
          </div>
        ) : (
          <OrganizersTable data={filteredOrganizers} />
        )}
      </Card>
    </div>
  );
}

export default Organizers;
