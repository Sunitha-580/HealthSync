import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import "../styles/Profile.css";

const Profile = () => {
  const { user, logoutUser, loginUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    timezone:
      user?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
  });

  const handleDeleteAccount = async () => {
    if (
      !window.confirm(
        "Are you sure you want to delete your account? This action cannot be undone!\n\nAll your medications and data will be permanently deleted."
      )
    ) {
      return;
    }

    try {
      setLoading(true);
      await API.delete("/auth/profile");

      // Logout user after account deletion
      logoutUser();
      navigate("/");
      alert("Your account has been deleted successfully.");
    } catch (error) {
      console.error("Error deleting account:", error);
      alert("Error deleting account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    if (!isEditing && user) {
      setEditForm({
        name: user.name || "",
        phone: user.phone || "",
        timezone:
          user.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
      });
    }
  };

  const handleEditChange = (e) => {
    let value = e.target.value;

    // Special handling for phone field
    if (e.target.name === "phone") {
      // Remove any non-digit characters
      value = value.replace(/\D/g, "");

      // If starting with 91, add + prefix, otherwise just use the digits
      if (value.startsWith("91") && value.length > 2) {
        value = "+" + value;
      } else if (value.length > 0) {
        value = "+91 " + value;
      }
    }

    setEditForm({
      ...editForm,
      [e.target.name]: value,
    });
  };

  const handleSave = async () => {
    try {
      setLoading(true);

      // Update profile via API
      const res = await API.put("/auth/profile", editForm);

      // Update user context with new data
      const updatedUser = { ...user, ...editForm };
      loginUser(localStorage.getItem("healthSync_token"), updatedUser);

      alert("Profile updated successfully!");
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Error updating profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    if (user) {
      setEditForm({
        name: user.name || "",
        phone: user.phone || "",
        timezone:
          user.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
      });
    }
  };

  // Format timezone for display
  const formatTimezone = (timezone) => {
    if (!timezone) return "Not set";
    return timezone.split("/").pop().replace(/_/g, " ");
  };

  // Format phone number for display
  const formatPhoneDisplay = (phone) => {
    if (!phone) return "Not provided";
    return phone;
  };

  if (!user) {
    return (
      <div className="profile-container">
        <div className="loading">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            <i className="fas fa-user-circle"></i>
          </div>
          <h2>My Profile</h2>
          <p>Manage your HealthSync account information</p>
        </div>

        <div className="profile-info">
          <div className="info-group">
            <label>
              <i className="fas fa-user"></i> Full Name
            </label>
            {isEditing ? (
              <input
                type="text"
                name="name"
                value={editForm.name}
                onChange={handleEditChange}
                className="edit-input"
                placeholder="Enter your full name"
              />
            ) : (
              <p>{user.name || "Not available"}</p>
            )}
          </div>

          <div className="info-group">
            <label>
              <i className="fas fa-envelope"></i> Email Address
            </label>
            <p className="readonly-field">{user.email || "Not available"}</p>
            <small>Email cannot be changed</small>
          </div>

          <div className="info-group">
            <label>
              <i className="fas fa-phone"></i> Phone Number
            </label>
            {isEditing ? (
              <div>
                <input
                  type="tel"
                  name="phone"
                  value={editForm.phone}
                  onChange={handleEditChange}
                  className="edit-input"
                  placeholder="+91 Enter your phone number"
                />
                <small
                  style={{
                    color: "#666",
                    fontSize: "12px",
                    marginTop: "5px",
                    display: "block",
                  }}
                >
                  Format: +91 XXXXXXXXXX
                </small>
              </div>
            ) : (
              <p>{formatPhoneDisplay(user.phone)}</p>
            )}
          </div>

          <div className="info-group">
            <label>
              <i className="fas fa-globe"></i> Timezone
            </label>
            {isEditing ? (
              <select
                name="timezone"
                value={editForm.timezone}
                onChange={handleEditChange}
                className="edit-input"
              >
                <option value="Asia/Kolkata">India Standard Time (IST)</option>
                <option value="America/New_York">Eastern Time (ET)</option>
                <option value="America/Chicago">Central Time (CT)</option>
                <option value="America/Denver">Mountain Time (MT)</option>
                <option value="America/Los_Angeles">Pacific Time (PT)</option>
                <option value="Europe/London">Greenwich Mean Time (GMT)</option>
                <option value="Europe/Paris">
                  Central European Time (CET)
                </option>
              </select>
            ) : (
              <p>{formatTimezone(user.timezone)}</p>
            )}
          </div>

          <div className="info-group">
            <label>
              <i className="fas fa-calendar"></i> Member Since
            </label>
            <p>{new Date(user.createdAt || Date.now()).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="profile-actions">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="save-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Saving...
                  </>
                ) : (
                  <>
                    <i className="fas fa-check"></i> Save Changes
                  </>
                )}
              </button>
              <button onClick={handleCancel} className="cancel-btn">
                <i className="fas fa-times"></i> Cancel
              </button>
            </>
          ) : (
            // REMOVED SIGN OUT BUTTON - Only Edit Profile remains
            <button onClick={handleEditToggle} className="edit-btn">
              <i className="fas fa-edit"></i> Edit Profile
            </button>
          )}
        </div>

        {/* Account Deletion Section */}
        <div className="account-danger-zone">
          <h3>Danger Zone</h3>
          <div className="danger-content">
            <p>
              Once you delete your account, there is no going back. All your
              data will be permanently deleted.
            </p>
            <button
              onClick={handleDeleteAccount}
              className="delete-account-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Deleting...
                </>
              ) : (
                <>
                  <i className="fas fa-trash"></i> Delete My Account
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
