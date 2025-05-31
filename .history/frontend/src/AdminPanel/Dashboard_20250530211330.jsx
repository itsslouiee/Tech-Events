import React, { useState, useEffect } from "react";
import { Line, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Users, Calendar, ClipboardCheck } from "lucide-react";
import { adminService } from "../api/adminService";
import { useNavigate } from "react-router-dom";
import { useToast } from "../components/ui/Toast";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [stats, setStats] = useState({
    totalOrganizers: 0,
    totalEvents: 0,
    pendingApprovals: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem("token");
    if (!token) {
      // Redirect to admin login if not authenticated
      navigate("/admin/login");
      return;
    }
    fetchDashboardData();
  }, [navigate]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [
        approvedOrganizers,
        approvedEvents,
        pendingEvents,
        pendingOrganizers,
      ] = await Promise.all([
        adminService.getApprovedOrganizers(),
        adminService.getApprovedEvents(),
        adminService.getPendingEvents(),
        adminService.getPendingRegistrations(),
      ]);

      setStats({
        totalOrganizers: approvedOrganizers.organizers.length,
        totalEvents: approvedEvents.data.length,
        pendingApprovals:
          pendingEvents.data.length + pendingOrganizers.organizers.length,
      });
    } catch (err) {
      if (err.message.includes("401") || err.message.includes("403")) {
        // If unauthorized, redirect to login
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        setError(err.message);
        addToast({
          title: "Error",
          description: err.message || "Failed to fetch dashboard data",
          variant: "destructive",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  // Line chart data
  const lineChartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Events",
        data: [
          stats.totalEvents,
          stats.totalEvents + 2,
          stats.totalEvents + 4,
          stats.totalEvents + 3,
          stats.totalEvents + 5,
          stats.totalEvents + 6,
          stats.totalEvents + 7,
        ],
        borderColor: "#4ade80",
        backgroundColor: "rgba(74, 222, 128, 0.1)",
        tension: 0.4,
      },
      {
        label: "Organizers",
        data: [
          stats.totalOrganizers,
          stats.totalOrganizers + 1,
          stats.totalOrganizers + 2,
          stats.totalOrganizers + 3,
          stats.totalOrganizers + 4,
          stats.totalOrganizers + 5,
          stats.totalOrganizers + 6,
        ],
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        tension: 0.4,
      },
      {
        label: "Pending Approvals",
        data: [
          stats.pendingApprovals,
          stats.pendingApprovals - 1,
          stats.pendingApprovals - 2,
          stats.pendingApprovals - 1,
          stats.pendingApprovals - 3,
          stats.pendingApprovals - 2,
          stats.pendingApprovals - 1,
        ],
        borderColor: "#ec4899",
        backgroundColor: "rgba(236, 72, 153, 0.1)",
        tension: 0.4,
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        align: "start",
        labels: {
          boxWidth: 10,
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          drawBorder: false,
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  // Doughnut chart data
  const doughnutChartData = {
    labels: ["Events", "Organizers", "Pending"],
    datasets: [
      {
        data: [
          stats.totalEvents,
          stats.totalOrganizers,
          stats.pendingApprovals,
        ],
        backgroundColor: [
          "rgba(59, 130, 246, 0.2)",
          "rgba(74, 222, 128, 0.2)",
          "rgba(236, 72, 153, 0.2)",
        ],
        borderColor: [
          "rgba(59, 130, 246, 1)",
          "rgba(74, 222, 128, 1)",
          "rgba(236, 72, 153, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const doughnutChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%",
    plugins: {
      legend: {
        display: true,
        position: "bottom",
      },
    },
  };

  if (loading) {
    return (
      <div className="admin-panel-loading">
        <div className="admin-panel-spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-panel-error-container">
        <Alert variant="error">{error}</Alert>
      </div>
    );
  }

  return (
    <div className="admin-panel-dashboard">
      <h1 className="admin-panel-dashboard-title">Dashboard</h1>

      {/* Stats Cards */}
      <div className="admin-panel-stats-grid">
        <Card className="admin-panel-stats-card">
          <div className="admin-panel-stats-content">
            <div className="admin-panel-stats-icon">
              <Users className="admin-panel-icon" />
            </div>
            <div className="admin-panel-stats-info">
              <h2 className="admin-panel-stats-label">Total Organizers</h2>
              <p className="admin-panel-stats-value">{stats.totalOrganizers}</p>
            </div>
          </div>
        </Card>

        <Card className="admin-panel-stats-card">
          <div className="admin-panel-stats-content">
            <div className="admin-panel-stats-icon">
              <Calendar className="admin-panel-icon" />
            </div>
            <div className="admin-panel-stats-info">
              <h2 className="admin-panel-stats-label">Total Events</h2>
              <p className="admin-panel-stats-value">{stats.totalEvents}</p>
            </div>
          </div>
        </Card>

        <Card className="admin-panel-stats-card">
          <div className="admin-panel-stats-content">
            <div className="admin-panel-stats-icon">
              <ClipboardCheck className="admin-panel-icon" />
            </div>
            <div className="admin-panel-stats-info">
              <h2 className="admin-panel-stats-label">Pending Approvals</h2>
              <p className="admin-panel-stats-value">
                {stats.pendingApprovals}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="admin-panel-charts-grid">
        <Card className="admin-panel-chart-card">
          <div className="admin-panel-chart-container">
            <Line data={lineChartData} options={lineChartOptions} />
          </div>
        </Card>

        <Card className="admin-panel-chart-card">
          <div className="admin-panel-chart-container">
            <Doughnut data={doughnutChartData} options={doughnutChartOptions} />
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
