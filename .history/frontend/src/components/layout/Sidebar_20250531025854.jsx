import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Calendar,
  UserCog,
  LogOut,
} from "lucide-react";
import ogo from "../../assets/ogo.png";
import { adminService } from "../../api/adminService";
import { useToast } from "../ui/Toast";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const navigation = [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Organizers", href: "/admin/organizers", icon: Users },
    { name: "Events", href: "/admin/events", icon: Calendar },
    { name: "Admins", href: "/admin/admins", icon: UserCog },
  ];

  const handleLogout = async () => {
    try {
      await adminService.logout();
      localStorage.removeItem("adminToken");
      navigate("/admin/login");
    } catch (error) {
      addToast({
        title: "Error",
        description: error.message || "Failed to logout",
        variant: "destructive",
      });
      localStorage.removeItem("adminToken");
      navigate("/admin/login");
    }
  };

  return (
    <div className="admin-panel-sidebar">
      <div className="admin-panel-logo">
        <Link
          to="/dashboard"
          style={{ display: "flex", alignItems: "center", gap: "10px" }}
        >
          <img
            src={ogo}
            alt="TechEvents Logo"
            style={{ width: "30px", height: "auto" }}
          />
          <span>TechEvents</span>
        </Link>
      </div>
      <nav className="admin-panel-nav">
        {navigation.map((item) => (
          <Link
            key={item.name}
            to={item.href}
            className={`admin-panel-nav-item ${
              location.pathname === item.href ? "active" : ""
            }`}
          >
            <item.icon className="admin-panel-nav-icon" />
            {item.name}
          </Link>
        ))}
      </nav>
      <div className="admin-panel-footer">
        <button onClick={handleLogout} className="admin-panel-logout">
          <LogOut className="admin-panel-nav-icon" />
          Log Out
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
