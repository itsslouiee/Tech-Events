import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import logo from "../../../assets/ogo.png";
import { useToast } from "../../ui/Toast";
import "../../../styles/adminPanel.css";

function Layout() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  useEffect(() => {
    const adminToken = localStorage.getItem("adminToken");
    if (!adminToken) {
      showToast("Please login to access admin panel", "error");
      navigate("/adminlogin");
    }
  }, [navigate, showToast]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminData");
    showToast("Logged out successfully", "success");
    navigate("/adminlogin");
  };

  return (
    <div className="admin-panel-container">
      <Sidebar />
      <div className="admin-panel-main">
        <Header onLogout={handleLogout} />
        <main className="admin-panel-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function Header({ onLogout }) {
  const adminData = JSON.parse(localStorage.getItem("adminData") || "{}");

  return (
    <header className="admin-panel-header">
      <div className="admin-panel-header-left">
        <img src={logo} alt="Logo" className="admin-logo" />
        <h1 className="admin-panel-header-title">Admin Panel</h1>
      </div>
      <div className="admin-panel-header-right">
        <span className="admin-name">{adminData.name || "Admin"}</span>
        <button onClick={onLogout} className="admin-logout-btn">
          Logout
        </button>
      </div>
    </header>
  );
}

export default Layout;
