import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import AdminsGrid from "../components/tables/AdminsGrid";
import Input from "../components/ui/Input";
import { adminService } from "../api/adminService";
import { useToast } from "../components/ui/Toast";
import Card from "../components/ui/Card";

function Admins() {
  const [search, setSearch] = useState("");
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const fetchAdmins = async () => {
    try {
      setLoading(true);
      const response = await adminService.getAdmins();
      const mappedData = response.admins.map((admin) => ({
        id: admin._id,
        name: admin.name,
        email: admin.email,
        image: admin.image,
      }));
      setAdmins(mappedData);
    } catch (error) {
      addToast({
        title: "Error",
        description: error.message || "Failed to fetch admins",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const filteredAdmins = admins.filter(
    (admin) =>
      admin.name.toLowerCase().includes(search.toLowerCase()) ||
      admin.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-panel-page">
      <div className="admin-panel-page-header">
        <h1 className="admin-panel-page-title">Admins</h1>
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
      </div>
      <Card className="admin-panel-page-content">
        {loading ? (
          <div className="admin-panel-loading">
            <div className="admin-panel-spinner"></div>
          </div>
        ) : (
          <AdminsGrid data={filteredAdmins} />
        )}
      </Card>
    </div>
  );
}

export default Admins;
