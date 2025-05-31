import React from "react";
import { createBrowserRouter, RouterProvider, Outlet, Navigate } from "react-router-dom";

// Main App Components
import Footer from "./Routes/Homepage/Footer";
import Header from "./Routes/Homepage/Header";
import HeroSection from "./Routes/Homepage/HeroSection";
import RecentEventsSection from "./Routes/Homepage/RecentEventsSection";
import CategoriesSection from "./Routes/Homepage/CategoriesSection";
import PopularEventsSection from "./Routes/Homepage/PopularEventsSection";
import TrendingOrganizersSection from "./Routes/Homepage/TrendingOrganizersSection";
import EventsPage from "./Routes/Events/EventsPage";
import Login from "./Routes/Login/login";
import Signup from "./Routes/signUp/signup";
import VerifyEmail from "./Routes/VerifyEmail/VerifyEmail";
import OtpVerify from "./Routes/ForgetPassword/otpVerify";
import ForgotPassword from "./Routes/ForgetPassword/forgetpassword";
import NewPassword from "./Routes/ForgetPassword/NewPassword";
import AdminLogin from "./Routes/LoginAdmin/adminlogin";
import EventDetail from "./Routes/EventDetail/EventDetail";
import ProfilePage from "./Routes/ProfilePage/ProfilePage.jsx";
import ProfilePageVisitor from "./Routes/ProfilePageVisitor/ProfilePageVisitor.jsx";
import EventFormWrapper from "./Routes/Form/event-form-wrapper.jsx";

// Admin Panel Components
import Layout from "./components/layout/Layout";
import Dashboard from "./AdminPanel/Dashboard";
import Organizers from "./AdminPanel/Organizers";
import Events from "./AdminPanel/Events";
import OrganizersSubmission from "./AdminPanel/OrganizersSubmission";
import EventsSubmission from "./AdminPanel/EventsSubmission";
import Admins from "./AdminPanel/Admins";
import AdminPanelLogin from "./AdminPanel/Login";

// Toast Provider
import { ToastProvider } from "./components/ui/Toast";

// Root Layout for Main App
function RootLayout() {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

// Homepage Component
function Homepage() {
  return (
    <>
      <HeroSection />
      <RecentEventsSection />
      <CategoriesSection />
      <PopularEventsSection />
      <TrendingOrganizersSection />
    </>
  );
}

// Option 1: Single Token (Simple approach)
const ProtectedRoute = ({ children, redirectTo = "/login" }) => {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to={redirectTo} replace />;
  }
  return children;
};

// Option 2: Role-based Protection (If you want to check user roles)
const ProtectedAdminRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("userRole"); // or decode from JWT token
  
  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }
  
  if (userRole !== "admin") {
    return <Navigate to="/" replace />; // Redirect non-admins to home
  }
  
  return children;
};

const ProtectedUserRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// Combined Router
export const router = createBrowserRouter([
  // Main Application Routes
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Homepage />,
      },
      {
        path: "events",
        element: <EventsPage />,
      },
      {
        path: "event/:eventId",
        element: <EventDetail />,
      },
      {
        path: "profile",
        element: <ProfilePage />,
      },
      {
        path: "form",
        element: <EventFormWrapper />,
      },
      {
        path: "visitor/:organizerId",
        element: <ProfilePageVisitor />,
      },
    ],
  },
  
  // Authentication Routes (without header/footer)
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/verifyemail",
    element: <VerifyEmail />,
  },
  {
    path: "/forgotpassword",
    element: <ForgotPassword />,
  },
  {
    path: "/otpverify",
    element: <OtpVerify />,
  },
  {
    path: "/newpassword",
    element: <NewPassword />,
  },
  {
    path: "/adminlogin", // Keep this for backward compatibility
    element: <AdminLogin />,
  },

  // Admin Panel Routes
  {
    path: "/admin/login",
    element: <AdminPanelLogin />,
  },
  {
    path: "/admin",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to="/admin/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "organizers",
        element: <Organizers />,
      },
      {
        path: "events",
        element: <Events />,
      },
      {
        path: "organizers-submission",
        element: <OrganizersSubmission />,
      },
      {
        path: "events-submission",
        element: <EventsSubmission />,
      },
      {
        path: "admins",
        element: <Admins />,
      },
    ],
  },

  // Catch all route - redirect to home
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

// Main App Component
export default function App() {
  return (
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>
}