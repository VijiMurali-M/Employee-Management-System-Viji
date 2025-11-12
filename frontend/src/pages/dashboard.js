import React from "react";
import { FaBell, FaCog, FaUserCircle } from "react-icons/fa";

function Dashboard() {
  return (
    <div className="container-fluid p-4 bg-light" style={{ minHeight: "100vh" }}>
      {/* Top Navbar Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="text-primary fw-bold">Employee Dashboard</h3>

        <div className="d-flex align-items-center gap-3">
          <FaBell size={22} className="text-secondary" title="Notifications" style={{ cursor: "pointer" }} />
          <FaCog size={22} className="text-secondary" title="Settings" style={{ cursor: "pointer" }} />
          <FaUserCircle size={28} className="text-primary" title="Profile" style={{ cursor: "pointer" }} />
        </div>
      </div>

      {/* Main content */}
      <div className="card shadow-sm p-4" style={{ borderRadius: "15px", backgroundColor: "white" }}>
        <h5 className="text-secondary mb-3">Welcome to your dashboard</h5>
        <p className="text-muted">
          Here you can manage employees, view their details, and track updates easily.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
