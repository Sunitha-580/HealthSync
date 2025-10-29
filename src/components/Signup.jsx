// components/Signup.jsx
import React, { useState, useContext } from "react";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Auth.css";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { loginUser, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  // Redirect if already authenticated
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate("/profile");
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(""); 
  };

  const handlePhoneChange = (e) => {
    let value = e.target.value;

    // Remove any non-digit characters
    value = value.replace(/\D/g, "");

    // If starting with 91, add + prefix, otherwise just use the digits
    if (value.startsWith("91") && value.length > 2) {
      value = "+" + value;
    } else if (value.length > 0) {
      value = "+91 " + value;
    }

    setFormData({ ...formData, phone: value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Basic validation
    if (!formData.name || !formData.email || !formData.password) {
      setError("Please fill in all required fields");
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      setLoading(false);
      return;
    }

    try {
      console.log("Signup: Attempting to create account", formData);
      const res = await API.post("/auth/signup", formData);
      console.log("Signup: Response received", res.data);

      const token = res.data.token;

      // Get user profile with the new token
      const profileRes = await API.get("/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("Signup: Profile data received", profileRes.data);

      // Login user with token and profile data
      loginUser(token, profileRes.data);

      // Navigate to profile page
      console.log("Signup: Navigation to profile");
      navigate("/profile");
    } catch (err) {
      console.error("Signup: Error occurred", err);
      const errorMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Error creating account. Please try again.";
      setError(errorMessage);

      // Check if it's an email already exists error
      if (
        errorMessage.toLowerCase().includes("already exists") ||
        errorMessage.toLowerCase().includes("email already")
      ) {
        setError(
          "An account with this email already exists. Please login instead."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <i className="fas fa-heartbeat auth-logo"></i>
          <h2>Create Account</h2>
          <p>Join HealthSync and start tracking your wellness</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="error-message">
            <i className="fas fa-exclamation-circle"></i>
            {error}
            {error.includes("already exists") && (
              <div style={{ marginTop: "10px" }}>
                <Link to="/login" className="auth-link">
                  Click here to login instead
                </Link>
              </div>
            )}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <div className="input-with-icon">
              <i className="fas fa-user"></i>
              <input
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <div className="input-with-icon">
              <i className="fas fa-envelope"></i>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password *</label>
            <div className="input-with-icon">
              <i className="fas fa-lock"></i>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="Create a password (min. 6 characters)"
                value={formData.password}
                onChange={handleChange}
                required
                minLength="6"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number (Optional)</label>
            <div className="input-with-icon">
              <i className="fas fa-phone"></i>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 Enter your phone number"
                value={formData.phone}
                onChange={handlePhoneChange}
              />
            </div>
            <small style={{ color: "#666", fontSize: "12px" }}>
              Format: +91 XXXXXXXXXX
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="timezone">Timezone</label>
            <div className="input-with-icon">
              <i className="fas fa-globe"></i>
              <input
                id="timezone"
                name="timezone"
                value={formData.timezone}
                onChange={handleChange}
                readOnly
                className="readonly-input"
              />
            </div>
            <small>Automatically detected</small>
          </div>

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i> Creating Account...
              </>
            ) : (
              <>
                <i className="fas fa-user-plus"></i> Create Account
              </>
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account?{" "}
            <Link to="/login" className="auth-link">
              Login here
            </Link>
          </p>
          <Link to="/" className="back-home">
            <i className="fas fa-arrow-left"></i> Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
