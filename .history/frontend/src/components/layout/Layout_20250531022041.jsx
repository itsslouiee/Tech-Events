import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import AdminPanelHeader from "./AdminPanelHeader";
import ogo from "../../assets/ogo.png"; // adjust the path as needed
import "../../styles/adminPanel.css";

function Layout() {
  return (
    <div className="admin-panel-container">
      <Sidebar />
      <div className="admin-panel-main">
        <AdminPanelHeader />
        <main className="admin-panel-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
