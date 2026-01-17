import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { db } from "../services/firebase";
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc, serverTimestamp, query, where } from "firebase/firestore";
import "../styles/Inventory.css";

const Inventory = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [inventoryItems, setInventoryItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    itemName: "",
    itemType: "",
    quantity: "",
    unit: "",
    purchaseDate: "",
    cost: "",
    notes: ""
  });

  // Fetch inventory items
  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      setLoading(true);
      const inventoryRef = collection(db, "users", user.uid, "inventory");
      const q = query(inventoryRef);
      const querySnapshot = await getDocs(q);
      const items = [];
      querySnapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() });
      });
      setInventoryItems(items);
      setError("");
    } catch (err) {
      console.error("Error fetching inventory:", err);
      setError("Failed to load inventory items");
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
      const inventoryRef = collection(db, "users", user.uid, "inventory");

      if (editingId) {
        // Update existing item
        const itemDoc = doc(db, "users", user.uid, "inventory", editingId);
        await updateDoc(itemDoc, {
          ...formData,
          quantity: parseFloat(formData.quantity),
          cost: parseFloat(formData.cost),
          updatedAt: serverTimestamp()
        });
        alert("Inventory item updated successfully!");
      } else {
        // Add new item
        await addDoc(inventoryRef, {
          ...formData,
          quantity: parseFloat(formData.quantity),
          cost: parseFloat(formData.cost),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
        alert("Inventory item added successfully!");
      }

      // Reset form and refresh list
      setFormData({
        itemName: "",
        itemType: "",
        quantity: "",
        unit: "",
        purchaseDate: "",
        cost: "",
        notes: ""
      });
      setEditingId(null);
      setShowForm(false);
      await fetchInventory();
    } catch (err) {
      console.error("Error saving item:", err);
      setError("Failed to save inventory item");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setFormData({
      itemName: item.itemName,
      itemType: item.itemType,
      quantity: item.quantity.toString(),
      unit: item.unit,
      purchaseDate: item.purchaseDate,
      cost: item.cost.toString(),
      notes: item.notes
    });
    setEditingId(item.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        setLoading(true);
        const itemDoc = doc(db, "users", user.uid, "inventory", id);
        await deleteDoc(itemDoc);
        alert("Item deleted successfully!");
        await fetchInventory();
      } catch (err) {
        console.error("Error deleting item:", err);
        setError("Failed to delete item");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      itemName: "",
      itemType: "",
      quantity: "",
      unit: "",
      purchaseDate: "",
      cost: "",
      notes: ""
    });
  };

  const totalValue = inventoryItems.reduce((sum, item) => sum + (item.quantity * item.cost), 0);

  return (
    <div className="inventory-container">
      <header className="inventory-header">
        <button onClick={() => navigate("/dashboard")} className="back-btn">
          ← Back to Dashboard
        </button>
        <h1>📦 Inventory Management</h1>
        <button
          className="add-btn"
          onClick={() => {
            handleCancel();
            setShowForm(!showForm);
          }}
        >
          {showForm ? "Cancel" : "+ Add Item"}
        </button>
      </header>

      {error && <div className="error-message">{error}</div>}

      {/* Add/Edit Form */}
      {showForm && (
        <div className="inventory-form-container">
          <form onSubmit={handleSubmit} className="inventory-form">
            <h2>{editingId ? "Edit Inventory Item" : "Add New Inventory Item"}</h2>

            <div className="form-row">
              <div className="form-group">
                <label>Item Name *</label>
                <input
                  type="text"
                  name="itemName"
                  value={formData.itemName}
                  onChange={handleInputChange}
                  placeholder="e.g., Fertilizer, Seeds"
                  required
                />
              </div>

              <div className="form-group">
                <label>Item Type *</label>
                <select
                  name="itemType"
                  value={formData.itemType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select type</option>
                  <option value="fertilizer">Fertilizer</option>
                  <option value="seeds">Seeds</option>
                  <option value="pesticide">Pesticide</option>
                  <option value="tools">Tools</option>
                  <option value="machinery">Machinery</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Quantity *</label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  placeholder="Enter quantity"
                  step="0.01"
                  required
                />
              </div>

              <div className="form-group">
                <label>Unit *</label>
                <select
                  name="unit"
                  value={formData.unit}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select unit</option>
                  <option value="kg">Kilogram (kg)</option>
                  <option value="liter">Liter (L)</option>
                  <option value="pieces">Pieces</option>
                  <option value="bags">Bags</option>
                  <option value="boxes">Boxes</option>
                  <option value="units">Units</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Purchase Date</label>
                <input
                  type="date"
                  name="purchaseDate"
                  value={formData.purchaseDate}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Cost (₹) *</label>
                <input
                  type="number"
                  name="cost"
                  value={formData.cost}
                  onChange={handleInputChange}
                  placeholder="Enter cost"
                  step="0.01"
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
                placeholder="Additional notes"
                rows="3"
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="submit" disabled={loading}>
                {loading ? "Saving..." : editingId ? "Update Item" : "Add Item"}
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
          <h3>Total Items</h3>
          <p className="summary-value">{inventoryItems.length}</p>
        </div>
        <div className="summary-card">
          <h3>Total Value</h3>
          <p className="summary-value">₹{totalValue.toFixed(2)}</p>
        </div>
      </div>

      {/* Inventory Items List */}
      <div className="inventory-list">
        <h2>Inventory Items</h2>
        {loading && inventoryItems.length === 0 ? (
          <p className="no-items">Loading...</p>
        ) : inventoryItems.length === 0 ? (
          <p className="no-items">No inventory items yet. Add your first item to get started!</p>
        ) : (
          <div className="items-grid">
            {inventoryItems.map((item) => (
              <div key={item.id} className="inventory-card">
                <div className="card-header">
                  <h3>{item.itemName}</h3>
                  <span className="item-type">{item.itemType}</span>
                </div>

                <div className="card-content">
                  <div className="detail-row">
                    <span className="label">Quantity:</span>
                    <span className="value">{item.quantity} {item.unit}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Unit Cost:</span>
                    <span className="value">₹{item.cost.toFixed(2)}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Total Value:</span>
                    <span className="value">₹{(item.quantity * item.cost).toFixed(2)}</span>
                  </div>
                  {item.purchaseDate && (
                    <div className="detail-row">
                      <span className="label">Purchase Date:</span>
                      <span className="value">{item.purchaseDate}</span>
                    </div>
                  )}
                  {item.notes && (
                    <div className="detail-row">
                      <span className="label">Notes:</span>
                      <span className="value">{item.notes}</span>
                    </div>
                  )}
                </div>

                <div className="card-actions">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(item.id)}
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

export default Inventory;
