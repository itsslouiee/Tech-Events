import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminService } from "../api/adminService";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await adminService.login(credentials);
      localStorage.setItem("adminToken", response.token);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.message || "Failed to login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-panel-login-container">
      <h1>Admin Login Test</h1>
    </div>
  );
};

export default AdminLogin;
