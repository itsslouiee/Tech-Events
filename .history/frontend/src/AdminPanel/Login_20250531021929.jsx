import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminService } from "../api/adminService";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const AdminLogin = () => {
  console.log("AdminLogin component rendering...");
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
    console.log("handleSubmit called");
    setError("");
    setLoading(true);

    try {
      console.log("Calling adminService.login");
      const response = await adminService.login(credentials);
      console.log("adminService.login successful", response);
      localStorage.setItem("adminToken", response.token);
      navigate("/admin/dashboard");
    } catch (err) {
      console.error("adminService.login failed", err);
      setError(err.message || "Failed to login");
    } finally {
      setLoading(false);
    }
  };

  console.log("AdminLogin component returning JSX...");
  return (
    <div className="admin-panel-login-container">
      <div className="admin-panel-login-card">
        <h1 className="admin-panel-login-title">Admin Login</h1>

        {error && (
          <Alert variant="error" className="admin-panel-login-alert">
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="admin-panel-login-form">
          <div className="admin-panel-form-group">
            <label htmlFor="email" className="admin-panel-form-label">
              Email
            </label>
            <Input
              type="email"
              id="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              required
              className="admin-panel-form-input"
            />
          </div>

          <div className="admin-panel-form-group">
            <label htmlFor="password" className="admin-panel-form-label">
              Password
            </label>
            <Input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              required
              className="admin-panel-form-input"
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="admin-panel-login-button"
          >
            {loading ? "Logging in..." : "Login"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
