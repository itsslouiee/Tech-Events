import React, { useState, useEffect } from "react";
import AdminsGrid from "../components/tables/AdminsGrid";
import { adminService } from "../api/adminService";
import { useToast } from "../components/ui/Toast";
import Card from "../components/ui/Card";

function Admins() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const customOrder = [
    "Anfel Benatmane",
    "Louisa Hadji",
    "Sarah Ibsaine",
    "Sami Mahdadi",
    "Souhaib Abdelouakil Faci",
    "Billal Brahami"
  ];

  const fetchAdmins = async () => {
    try {
      setLoading(true);
      const response = await adminService.getAdmins();
      const mappedData = response.admins.map((admin) => ({
        id: admin._id,
        name: admin.name,
        email: admin.email,
        image: admin.profilePic
      }));

      // Sort admins according to the custom order
      const sortedAdmins = [...mappedData].sort((a, b) => {
        const indexA = customOrder.indexOf(a.name);
        const indexB = customOrder.indexOf(b.name);
        return indexA - indexB;
      });

      setAdmins(sortedAdmins);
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

  return (
    <div className="admin-panel-page">
      <div className="admin-panel-page-header">
        <h1 className="admin-panel-page-title">Admins</h1>
      </div>
      <Card className="admin-panel-page-content">
        {loading ? (
          <div className="admin-panel-loading">
            <div className="admin-panel-spinner"></div>
          </div>
        ) : (
          <AdminsGrid data={admins} />
        )}
      </Card>
    </div>
  );
}

export default Admins;
