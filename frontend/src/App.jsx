import { createBrowserRouter } from "react-router-dom";
import React from "react";
import Login from "./Routes/Login/login";
import Example from "./Routes/example";
import Signup from "./Routes/signUp/signup";
import VerifyEmail from "./Routes/VerifyEmail/VerifyEmail";
import OtpVerify from "./Routes/ForgetPassword/otpVerify";
import ForgotPassword from "./Routes/ForgetPassword/forgetpassword"; 
import NewPassword from "./Routes/ForgetPassword/NewPassword";
import AdminLogin from "./Routes/LoginAdmin/adminlogin";
import EventDetail from "./Routes/EventDetail/EventDetail";
export const router = createBrowserRouter([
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
    path: "/example",
    element: <Example />,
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
    path: "/",
    element: <EventDetail />,
  },
  // {
  //   path: "/events/:id",
  //   element: <EventDetail />,
  // },
]);

