import {
  Outlet,
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import React from "react";

// Layout Components
import Footer from "./Routes/Homepage/Footer";
import Header from "./Routes/Homepage/Header";

// Homepage Components
import HeroSection from "./Routes/Homepage/HeroSection";
import RecentEventsSection from "./Routes/Homepage/RecentEventsSection";
import CategoriesSection from "./Routes/Homepage/CategoriesSection";
import PopularEventsSection from "./Routes/Homepage/PopularEventsSection";
import TrendingOrganizersSection from "./Routes/Homepage/TrendingOrganizersSection";

// Other Components
import EventsPage from "./Routes/Events/EventsPage";
import Login from "./Routes/Login/login"; // User login
import Signup from "./Routes/signUp/signup";
import VerifyEmail from "./Routes/VerifyEmail/VerifyEmail";
import OtpVerify from "./Routes/ForgetPassword/otpVerify";
import ForgotPassword from "./Routes/ForgetPassword/forgetpassword";
import NewPassword from "./Routes/ForgetPassword/NewPassword";
import AdminLogin from "./Routes/LoginAdmin/adminlogin"; // Admin login
import EventDetail from "./Routes/EventDetail/EventDetail";
import ProfilePage from "./Routes/ProfilePage/ProfilePage";
import ProfilePageVisitor from "./Routes/ProfilePageVisitor/ProfilePageVisitor";
import EventFormWrapper from "./Routes/Form/event-form-wrapper";
import { ToastProvider } from "./components/ui/Toast";

// Admin Panel Components
import Layout from "./components/layout/Layout"; // Admin layout
import Dashboard from "./AdminPanel/Dashboard";
import Organizers from "./AdminPanel/Organizers";
import Events from "./AdminPanel/Events";
import OrganizersSubmission from "./AdminPanel/OrganizersSubmission";
import EventsSubmission from "./AdminPanel/EventsSubmission";
import Admins from "./AdminPanel/Admins";

// Protected Route component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  if (!token) {
    // Assuming user login is at /login, admin login will be at /admin/login
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

// Root Layout Component for main site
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
    // Temporarily render simple text to test if Homepage component is rendering
    <div>Homepage Content Loading...</div>
    // <>\n    //   <HeroSection />\n    //   <RecentEventsSection />\n    //   <CategoriesSection />\n    //   <PopularEventsSection />\n    //   <TrendingOrganizersSection />\n    // </>\n  );
}

const router = createBrowserRouter([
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
        path: "visitor/:organizerId",
        element: <ProfilePageVisitor />,
      },
      {
        path: "form",
        element: <EventFormWrapper />,
      },
    ],
  },
  // User Authentication Routes (assuming these don't use RootLayout)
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

  // Admin Panel Routes
  {
    path: "/admin/login",
    element: <AdminLogin />,
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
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
]);

export default function App() {
  return (
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>
  );
}
