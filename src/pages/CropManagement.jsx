import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { db } from "../services/firebase";
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc, serverTimestamp, query } from "firebase/firestore";
import "../styles/CropManagement.css";

const CropManagement = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [crops, setCrops] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    cropName: "",
    cropType: "",
    plantedDate: "",
    expectedHarvestDate: "",
    area: "",
    seedVariety: "",
    soilType: "",
    irrigationType: "",
    status: "active",
    notes: ""
  });

  // Fetch crops
  useEffect(() => {
    fetchCrops();
  }, []);

  const fetchCrops = async () => {
    try {
      setLoading(true);
      const cropsRef = collection(db, "users", user.uid, "crops");
      const q = query(cropsRef);
      const querySnapshot = await getDocs(q);
      const cropsList = [];
      querySnapshot.forEach((doc) => {
        cropsList.push({ id: doc.id, ...doc.data() });
      });
      setCrops(cropsList);
      setError("");
    } catch (err) {
      console.error("Error fetching crops:", err);
      setError("Failed to load crops");
    } finally {
      setLoading(false);
    }
  };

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
      const cropsRef = collection(db, "users", user.uid, "crops");

      if (editingId) {
        // Update existing crop
        const cropDoc = doc(db, "users", user.uid, "crops", editingId);
        await updateDoc(cropDoc, {
          ...formData,
          area: parseFloat(formData.area),
          updatedAt: serverTimestamp()
        });
        alert("Crop updated successfully!");
      } else {
        // Add new crop
        await addDoc(cropsRef, {
          ...formData,
          area: parseFloat(formData.area),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
        alert("Crop added successfully!");
      }

      // Reset form and refresh list
      setFormData({
        cropName: "",
        cropType: "",
        plantedDate: "",
        expectedHarvestDate: "",
        area: "",
        seedVariety: "",
        soilType: "",
        irrigationType: "",
        status: "active",
        notes: ""
      });
      setEditingId(null);
      setShowForm(false);
      await fetchCrops();
    } catch (err) {
      console.error("Error saving crop:", err);
      setError("Failed to save crop");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (crop) => {
    setFormData({
      cropName: crop.cropName,
      cropType: crop.cropType,
      plantedDate: crop.plantedDate,
      expectedHarvestDate: crop.expectedHarvestDate,
      area: crop.area.toString(),
      seedVariety: crop.seedVariety,
      soilType: crop.soilType,
      irrigationType: crop.irrigationType,
      status: crop.status,
      notes: crop.notes
    });
    setEditingId(crop.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this crop record?")) {
      try {
        setLoading(true);
        const cropDoc = doc(db, "users", user.uid, "crops", id);
        await deleteDoc(cropDoc);
        alert("Crop deleted successfully!");
        await fetchCrops();
      } catch (err) {
        console.error("Error deleting crop:", err);
        setError("Failed to delete crop");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      cropName: "",
      cropType: "",
      plantedDate: "",
      expectedHarvestDate: "",
      area: "",
      seedVariety: "",
      soilType: "",
      irrigationType: "",
      status: "active",
      notes: ""
    });
  };

  const activeCrops = crops.filter(c => c.status === "active").length;
  const totalArea = crops.reduce((sum, crop) => sum + crop.area, 0);

  return (
    <div className="crop-container">
      <header className="crop-header">
        <button onClick={() => navigate("/dashboard")} className="back-btn">
          ← Back to Dashboard
        </button>
        <h1>🌾 Crop Management</h1>
        <button
          className="add-btn"
          onClick={() => {
            handleCancel();
            setShowForm(!showForm);
          }}
        >
          {showForm ? "Cancel" : "+ Add Crop"}
        </button>
      </header>

      {error && <div className="error-message">{error}</div>}

      {/* Add/Edit Form */}
      {showForm && (
        <div className="crop-form-container">
          <form onSubmit={handleSubmit} className="crop-form">
            <h2>{editingId ? "Edit Crop" : "Add New Crop"}</h2>

            <div className="form-row">
              <div className="form-group">
                <label>Crop Name *</label>
                <input
                  type="text"
                  name="cropName"
                  value={formData.cropName}
                  onChange={handleInputChange}
                  placeholder="e.g., Wheat, Rice"
                  required
                />
              </div>

              <div className="form-group">
                <label>Crop Type *</label>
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
                  <option value="sugarcane">Sugarcane</option>
                  <option value="cotton">Cotton</option>
                  <option value="vegetables">Vegetables</option>
                  <option value="fruits">Fruits</option>
                  <option value="pulses">Pulses</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Planted Date *</label>
                <input
                  type="date"
                  name="plantedDate"
                  value={formData.plantedDate}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Expected Harvest Date *</label>
                <input
                  type="date"
                  name="expectedHarvestDate"
                  value={formData.expectedHarvestDate}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Area (hectares) *</label>
                <input
                  type="number"
                  name="area"
                  value={formData.area}
                  onChange={handleInputChange}
                  placeholder="Enter area"
                  step="0.01"
                  required
                />
              </div>

              <div className="form-group">
                <label>Seed Variety</label>
                <input
                  type="text"
                  name="seedVariety"
                  value={formData.seedVariety}
                  onChange={handleInputChange}
                  placeholder="e.g., Hybrid, Local"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Soil Type</label>
                <select
                  name="soilType"
                  value={formData.soilType}
                  onChange={handleInputChange}
                >
                  <option value="">Select soil type</option>
                  <option value="loamy">Loamy</option>
                  <option value="clay">Clay</option>
                  <option value="sandy">Sandy</option>
                  <option value="silt">Silt</option>
                  <option value="mixed">Mixed</option>
                </select>
              </div>

              <div className="form-group">
                <label>Irrigation Type</label>
                <select
                  name="irrigationType"
                  value={formData.irrigationType}
                  onChange={handleInputChange}
                >
                  <option value="">Select irrigation type</option>
                  <option value="flood">Flood</option>
                  <option value="drip">Drip</option>
                  <option value="sprinkler">Sprinkler</option>
                  <option value="manual">Manual</option>
                  <option value="rainwater">Rainwater</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Status *</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  required
                >
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="abandoned">Abandoned</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Additional notes about the crop"
                rows="3"
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="submit" disabled={loading}>
                {loading ? "Saving..." : editingId ? "Update Crop" : "Add Crop"}
              </button>
              <button type="button" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Crops</h3>
          <p className="summary-value">{crops.length}</p>
        </div>
        <div className="summary-card">
          <h3>Active Crops</h3>
          <p className="summary-value">{activeCrops}</p>
        </div>
        <div className="summary-card">
          <h3>Total Area</h3>
          <p className="summary-value">{totalArea.toFixed(2)} ha</p>
        </div>
      </div>

      {/* Crops List */}
      <div className="crops-list">
        <h2>Crop Records</h2>
        {loading && crops.length === 0 ? (
          <p className="no-crops">Loading...</p>
        ) : crops.length === 0 ? (
          <p className="no-crops">No crops recorded yet. Add your first crop to get started!</p>
        ) : (
          <div className="crops-grid">
            {crops.map((crop) => (
              <div key={crop.id} className="crop-card">
                <div className="card-header">
                  <h3>{crop.cropName}</h3>
                  <span className={`status-badge status-${crop.status}`}>{crop.status}</span>
                </div>

                <div className="card-content">
                  <div className="detail-row">
                    <span className="label">Type:</span>
                    <span className="value">{crop.cropType}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Area:</span>
                    <span className="value">{crop.area} hectares</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Planted Date:</span>
                    <span className="value">{crop.plantedDate}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Expected Harvest:</span>
                    <span className="value">{crop.expectedHarvestDate}</span>
                  </div>
                  {crop.seedVariety && (
                    <div className="detail-row">
                      <span className="label">Seed Variety:</span>
                      <span className="value">{crop.seedVariety}</span>
                    </div>
                  )}
                  {crop.soilType && (
                    <div className="detail-row">
                      <span className="label">Soil Type:</span>
                      <span className="value">{crop.soilType}</span>
                    </div>
                  )}
                  {crop.irrigationType && (
                    <div className="detail-row">
                      <span className="label">Irrigation:</span>
                      <span className="value">{crop.irrigationType}</span>
                    </div>
                  )}
                  {crop.notes && (
                    <div className="detail-row">
                      <span className="label">Notes:</span>
                      <span className="value">{crop.notes}</span>
                    </div>
                  )}
                </div>

                <div className="card-actions">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(crop)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(crop.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CropManagement;
