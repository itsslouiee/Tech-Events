import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Organizers from "./pages/Organizers";
import Events from "./pages/Events";
import OrganizersSubmission from "./pages/OrganizersSubmission";
import EventsSubmission from "./pages/EventsSubmission";
import Admins from "./pages/Admins";
import Login from "./pages/Login";
import { ToastProvider } from "./components/ui/Toast";

// Protected Route component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <ToastProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="organizers" element={<Organizers />} />
            <Route path="events" element={<Events />} />
            <Route
              path="organizers-submission"
              element={<OrganizersSubmission />}
            />
            <Route path="events-submission" element={<EventsSubmission />} />
            <Route path="admins" element={<Admins />} />
          </Route>
        </Routes>
      </ToastProvider>
    </Router>
  );
}

export default App;
