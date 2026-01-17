import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { db } from "../services/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import "../styles/FarmRecords.css";

const FarmRecords = () => {
  const { user, userProfile } = useAuth();
  const navigate = useNavigate();
  const [farms, setFarms] = useState(userProfile?.farms || []);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    farmName: "",
    landSize: "",
    cropType: "",
    season: "",
    location: "",
    notes: ""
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");

      // Add farm record to Firestore
      const farmRef = collection(db, "users", user.uid, "farms");
      const newFarm = {
        ...formData,
        createdAt: serverTimestamp(),
        status: "active"
      };

      await addDoc(farmRef, newFarm);

      // Update local state
      setFarms([...farms, newFarm]);
      setFormData({
        farmName: "",
        landSize: "",
        cropType: "",
        season: "",
        location: "",
        notes: ""
      });
      setShowForm(false);

      alert("Farm record added successfully!");
    } catch (err) {
      console.error("Error adding farm record:", err);
      setError("Failed to add farm record. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="farm-records-container">
      <header className="records-header">
        <button onClick={() => navigate("/dashboard")} className="back-btn">
          ← Back to Dashboard
        </button>
        <h1>🌽 Farm Records Management</h1>
        <button
          className="add-farm-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Cancel" : "+ Add New Farm"}
        </button>
      </header>

      {error && <div className="error-message">{error}</div>}

      {/* Add Farm Form */}
      {showForm && (
        <div className="add-farm-form">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Farm Name</label>
              <input
                type="text"
                name="farmName"
                value={formData.farmName}
                onChange={handleInputChange}
                placeholder="Enter farm name"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Land Size (hectares)</label>
                <input
                  type="number"
                  name="landSize"
                  value={formData.landSize}
                  onChange={handleInputChange}
                  placeholder="Enter land size"
                  step="0.1"
                  required
                />
              </div>

              <div className="form-group">
                <label>Crop Type</label>
                <select
                  name="cropType"
                  value={formData.cropType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select crop type</option>
                  <option value="wheat">Wheat</option>
                  <option value="rice">Rice</option>
                  <option value="corn">Corn</option>
                  <option value="vegetables">Vegetables</option>
                  <option value="fruits">Fruits</option>
                  <option value="pulses">Pulses</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Season</label>
                <select
                  name="season"
                  value={formData.season}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select season</option>
                  <option value="kharif">Kharif (Monsoon)</option>
                  <option value="rabi">Rabi (Winter)</option>
                  <option value="summer">Summer</option>
                </select>
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Farm location/village"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Additional notes about the farm"
                rows="4"
              ></textarea>
            </div>

            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? "Adding..." : "Add Farm Record"}
            </button>
          </form>
        </div>
      )}

      {/* Farm Records List */}
      <div className="records-list">
        <h2>Your Farms ({farms.length})</h2>
        {farms.length === 0 ? (
          <p className="no-records">No farm records yet. Add your first farm to get started!</p>
        ) : (
          <div className="records-grid">
            {farms.map((farm, index) => (
              <div key={index} className="farm-card">
                <h3>{farm.farmName}</h3>
                <div className="farm-details">
                  <p><strong>Land Size:</strong> {farm.landSize} hectares</p>
                  <p><strong>Crop:</strong> {farm.cropType}</p>
                  <p><strong>Season:</strong> {farm.season}</p>
                  <p><strong>Location:</strong> {farm.location}</p>
                  {farm.notes && <p><strong>Notes:</strong> {farm.notes}</p>}
                </div>
                <div className="farm-status">
                  <span className={`status-badge ${farm.status}`}>{farm.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FarmRecords;
