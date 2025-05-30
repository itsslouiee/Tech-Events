import { Outlet, createBrowserRouter } from "react-router-dom";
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
import AdminLogin from "./Routes/LoginAdmin/adminlogin.jsx";
import EventDetail from "./Routes/EventDetail/EventDetail";
import ProfilePage from "./Routes/ProfilePage/ProfilePage.jsx";
import ProfilePageVisitor from "./Routes/ProfilePageVisitor/ProfilePageVisitor.jsx";
import EventFormWrapper from "./Routes/Form/event-form-wrapper.jsx";
import React from "react";
import { RouterProvider } from "react-router-dom";
import { ToastProvider } from "./Routes/Admin/ui/Toast.jsx";
import { router } from "./router";

export function Rootlayout() {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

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

export default function App() {
  return (
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>
  );
}


