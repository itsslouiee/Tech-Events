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
import { useAuth } from "../contexts/AuthContext";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { logout } = useAuth();

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Organizers", href: "/organizers", icon: Users },
    { name: "Events", href: "/events", icon: Calendar },
    { name: "Admins", href: "/admins", icon: UserCog },
  ];

  const handleLogout = async () => {
    // Use context logout function (updates state and clears localStorage)
    logout();

    // Explicitly remove token from localStorage as a fallback (redundant but safe)
    localStorage.removeItem("authToken");

    // Navigate immediately after clearing state and storage
    navigate("/login");

    try {
      // Attempt to call the backend logout API (fire-and-forget)
      await adminService.logout().catch(console.error);
    } catch (error) {
      console.error("Error during backend logout API call:", error);
      // Frontend state is already updated, just log the backend error
    }
  };

  return (
    <div className="admin-panel-sidebar">
      <div className="admin-panel-logo">
        <Link to="/dashboard">
          <img src={ogo} alt="TechEvents Logo" />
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
