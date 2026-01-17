import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Profile.css";

const Profile = () => {
  const { user, userProfile, updateUserProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: userProfile?.name || "",
    phone: userProfile?.phone || "",
    address: userProfile?.address || "",
    farmingExperience: userProfile?.farmingExperience || ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      await updateUserProfile(formData);
      setIsEditing(false);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating profile:", err);
      setError("Failed to update profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div className="profile-container">
      <header className="profile-header">
        <button onClick={() => navigate("/dashboard")} className="back-btn">
          ← Back to Dashboard
        </button>
        <h1>👤 My Profile</h1>
      </header>

      <div className="profile-content">
        <div className="profile-card">
          {/* Profile Picture */}
          <div className="profile-picture-section">
            {user?.photoURL && (
              <img src={user.photoURL} alt="Profile" className="profile-picture" />
            )}
            <div className="profile-basic">
              <h2>{userProfile?.name || "Farmer"}</h2>
              <p className="email">{user?.email}</p>
              <p className="role">Role: {userProfile?.role || "Farmer"}</p>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          {!isEditing ? (
            <div className="profile-details">
              <div className="detail-row">
                <span className="label">Phone:</span>
                <span className="value">{formData.phone || "Not provided"}</span>
              </div>
              <div className="detail-row">
                <span className="label">Address:</span>
                <span className="value">{formData.address || "Not provided"}</span>
              </div>
              <div className="detail-row">
                <span className="label">Farming Experience:</span>
                <span className="value">{formData.farmingExperience || "Not provided"}</span>
              </div>
              <div className="detail-row">
                <span className="label">Account Created:</span>
                <span className="value">
                  {userProfile?.createdAt?.toDate?.().toLocaleDateString() || 'N/A'}
                </span>
              </div>
              <div className="detail-row">
                <span className="label">Active Farms:</span>
                <span className="value">{userProfile?.farms?.length || 0}</span>
              </div>

              <button
                className="edit-btn"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </button>
            </div>
          ) : (
            <form onSubmit={handleUpdate} className="profile-form">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+91 XXXXXXXXXX"
                />
              </div>

              <div className="form-group">
                <label>Address</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Your address"
                  rows="3"
                ></textarea>
              </div>

              <div className="form-group">
                <label>Farming Experience (Years)</label>
                <input
                  type="text"
                  name="farmingExperience"
                  value={formData.farmingExperience}
                  onChange={handleInputChange}
                  placeholder="e.g., 10 years"
                />
              </div>

              <div className="form-actions">
                <button type="submit" disabled={loading} className="save-btn">
                  {loading ? "Saving..." : "Save Changes"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="cancel-btn"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h3>Quick Actions</h3>
          <button
            className="action-btn farms-btn"
            onClick={() => navigate("/farm-records")}
          >
            🌽 Manage Farms
          </button>
          <button
            className="action-btn weather-btn"
            onClick={() => navigate("/weather")}
          >
            🌤️ Weather Info
          </button>
          <button
            className="action-btn logout-btn"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
