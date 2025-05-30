import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import ogo from "../../assets/ogo.png"; // adjust the path as needed
import "../../styles/adminPanel.css";

function Layout() {
  return (
    <div className="admin-panel-container">
      <Sidebar />
      <div className="admin-panel-main">
        <Header />
        <main className="admin-panel-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="admin-panel-header">
      <span className="admin-panel-header-title"></span>
    </header>
  );
}

export default Layout;
