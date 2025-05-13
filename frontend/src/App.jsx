// // import { useState } from 'react'
// import React from "react";
// // import "./App.css";
// import Login from "./Routes/Login/login";

// function App() {
//   return (
//     <>
//       <Login />
//     </>
//   );
// }

// export default App;
import { createBrowserRouter} from "react-router-dom";
import React from "react";
import ProfilePage from "./Routes/ProfilePage/ProfilePage.jsx";
import Form from "./Routes/Form/Form.jsx"
import ProfilePageVisitor from "./Routes/ProfilePageVisitor/ProfilePageVisitor.jsx"
import EventFormWrapper from "./Routes/Form/event-form-wrapper.jsx";
import Login from "./Routes/Login/login";
import Example from "./Routes/Example.jsx";

export const router = createBrowserRouter([
  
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
    element: <ProfilePageVisitor />
  },
  {
    path: "/example",
    element: <Example />
  },
  {
    path: "/login",
    element: <Login />
  }

]);

