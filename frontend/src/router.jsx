import { createBrowserRouter } from "react-router-dom";
import { Rootlayout } from "./App.jsx";
import HeroSection from "./Routes/Homepage/HeroSection.jsx";
import RecentEventsSection from "./Routes/Homepage/RecentEventsSection.jsx";
import CategoriesSection from "./Routes/Homepage/CategoriesSection.jsx";
import PopularEventsSection from "./Routes/Homepage/PopularEventsSection.jsx";
import TrendingOrganizersSection from "./Routes/Homepage/TrendingOrganizersSection.jsx";
import EventsPage from "./Routes/Events/EventsPage.jsx";
import Login from "./Routes/Login/login.jsx";
import Signup from "./Routes/signUp/signup.jsx";
import VerifyEmail from "./Routes/VerifyEmail/VerifyEmail.jsx";
import OtpVerify from "./Routes/ForgetPassword/otpVerify.jsx";
import ForgotPassword from "./Routes/ForgetPassword/forgetpassword.jsx";
import NewPassword from "./Routes/ForgetPassword/NewPassword.jsx";
import AdminLogin from "./Routes/LoginAdmin/adminlogin.jsx";
import EventDetail from "./Routes/EventDetail/EventDetail.jsx";
import ProfilePage from "./Routes/ProfilePage/ProfilePage.jsx";
import ProfilePageVisitor from "./Routes/ProfilePageVisitor/ProfilePageVisitor.jsx";
import EventFormWrapper from "./Routes/Form/event-form-wrapper.jsx";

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

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Rootlayout />,
    children: [
      {
        index: true,
        element: <Homepage />,
      },
      {
        path: "events",
        element: <EventsPage />,
      },
    ],
  },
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
    path: "/adminlogin",
    element: <AdminLogin />,
  },
  {
    path: "/newpassword",
    element: <NewPassword />,
  },
  {
    path: "/event/:eventId",
    element: <EventDetail />,
  },
  {
    path: "/profile",
    element: <ProfilePage />,
  },
  {
    path: "/form",
    element: <EventFormWrapper />,
  },
  {
    path: "/visitor/:organizerId",
    element: <ProfilePageVisitor />,
  },
]);
