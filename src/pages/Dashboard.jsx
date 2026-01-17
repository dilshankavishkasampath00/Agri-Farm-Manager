import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { locationService } from "../services/locationService";
import { weatherService } from "../services/weatherService";
import Weather from "../components/Weather";
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { db } from "../services/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const { user, userProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cropData, setCropData] = useState([]);
  const [inventoryData, setInventoryData] = useState([]);
  const [cropStatusChart, setCropStatusChart] = useState([]);
  const [inventoryCategoryChart, setInventoryCategoryChart] = useState([]);

  // Get user location and fetch weather
  useEffect(() => {
    const fetchLocationAndWeather = async () => {
      try {
        setLoading(true);
        // Get current location
        const coords = await locationService.getCurrentLocation();
        setLocation(coords);

        // Fetch weather data
        const weatherData = await weatherService.getCurrentWeather(
          coords.latitude,
          coords.longitude
        );
        setWeather(weatherData);

        // Fetch alerts
        const weatherAlerts = await weatherService.getWeatherAlerts(
          coords.latitude,
          coords.longitude
        );
        setAlerts(weatherAlerts);

        setError("");
      } catch (err) {
        console.error("Error:", err);
        setError("Unable to fetch location and weather data");
      } finally {
        setLoading(false);
      }
    };

    fetchLocationAndWeather();

    // Watch location every 30 seconds
    const watchId = locationService.watchLocation(
      (newLocation) => {
        setLocation(newLocation);
      },
      (error) => {
        console.error("Location watch error:", error);
      }
    );

    return () => {
      locationService.stopWatchingLocation(watchId);
    };
  }, []);

  // Fetch Crop and Inventory Data
  useEffect(() => {
    const fetchChartsData = async () => {
      if (!user) return;
      try {
        // Fetch crops
        const cropsRef = collection(db, `users/${user.uid}/crops`);
        const cropsSnapshot = await getDocs(cropsRef);
        const crops = cropsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setCropData(crops);

        // Process crop status data
        const statusCount = {
          active: crops.filter(c => c.status === "active").length,
          completed: crops.filter(c => c.status === "completed").length,
          abandoned: crops.filter(c => c.status === "abandoned").length
        };
        setCropStatusChart([
          { name: "Active", value: statusCount.active, fill: "#4CAF50" },
          { name: "Completed", value: statusCount.completed, fill: "#2196F3" },
          { name: "Abandoned", value: statusCount.abandoned, fill: "#FF9800" }
        ]);

        // Fetch inventory
        const inventoryRef = collection(db, `users/${user.uid}/inventory`);
        const inventorySnapshot = await getDocs(inventoryRef);
        const inventory = inventorySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setInventoryData(inventory);

        // Process inventory category data
        const categoryCount = {};
        inventory.forEach(item => {
          const category = item.category || "Other";
          categoryCount[category] = (categoryCount[category] || 0) + item.quantity;
        });
        
        const colors = ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF"];
        const categoryData = Object.entries(categoryCount).map((entry, index) => ({
          name: entry[0],
          value: entry[1],
          fill: colors[index % colors.length]
        }));
        setInventoryCategoryChart(categoryData);
      } catch (err) {
        console.error("Error fetching charts data:", err);
      }
    };

    fetchChartsData();
  }, [user]);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div className="dashboard-container">
      {/* Professional Header/Navbar */}
      <header className="professional-navbar">
        <div className="navbar-brand">
          <div className="brand-logo">🌾</div>
          <div className="brand-text">
            <h2>AgriFarm</h2>
            <p>Management System</p>
          </div>
        </div>
        
        <div className="navbar-center">
          <div className="navbar-title">Farm Management Dashboard</div>
        </div>

        <div className="navbar-right">
          <div className="user-profile-section">
            {user?.photoURL && <img src={user.photoURL} alt="User" className="nav-avatar" />}
            <div className="user-details">
              <p className="user-name-nav">{userProfile?.name || "Farmer"}</p>
              <p className="user-email-nav">{user?.email}</p>
            </div>
          </div>
          <button className="logout-btn-pro" onClick={handleLogout}>
            <span>↥</span> Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main-pro">
        {/* Top Info Section */}
        <div className="top-info-section">
          {/* Location Info Card */}
          {location && (
            <div className="info-card location-info-card">
              <div className="info-header">
                <h3>📍 Current Location</h3>
              </div>
              <div className="info-content">
                <div className="location-item">
                  <span className="label">Latitude:</span>
                  <span className="value">{location.latitude.toFixed(4)}°</span>
                </div>
                <div className="location-item">
                  <span className="label">Longitude:</span>
                  <span className="value">{location.longitude.toFixed(4)}°</span>
                </div>
                <div className="location-item">
                  <span className="label">Accuracy:</span>
                  <span className="value">{location.accuracy.toFixed(0)}m</span>
                </div>
              </div>
            </div>
          )}

          {/* Weather Info Card */}
          {loading ? (
            <div className="info-card loading">Loading weather data...</div>
          ) : error ? (
            <div className="info-card error">{error}</div>
          ) : weather ? (
            <div className="info-card weather-card">
              <div className="weather-header">
                <h3>🌤️ Current Weather</h3>
              </div>
              <div className="weather-display">
                <div className="temp-main">{Math.round(weather.temperature)}°C</div>
                <div className="weather-details">
                  <p>{weather.description}</p>
                  <div className="weather-metrics">
                    <span>💧 Humidity: {weather.humidity}%</span>
                    <span>💨 Wind: {weather.windSpeed} m/s</span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Alerts Section */}
        {alerts.length > 0 && (
          <div className="alerts-card">
            <div className="alerts-header">
              <h3>⚠️ Active Alerts</h3>
              <span className="alert-badge">{alerts.length}</span>
            </div>
            <div className="alerts-content">
              {alerts.map((alert, index) => (
                <div key={index} className={`alert-item alert-${alert.severity}`}>
                  <span className="alert-icon">⚡</span>
                  <div className="alert-body">
                    <strong>{alert.type}</strong>
                    <p>{alert.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key Metrics Section */}
        <div className="metrics-section">
          <h3 className="section-title">Key Metrics</h3>
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-icon crops-icon">🌾</div>
              <div className="metric-info">
                <p className="metric-label">Total Crops</p>
                <p className="metric-value">{cropData.length}</p>
                <p className="metric-change">Active management</p>
              </div>
            </div>
            <div className="metric-card">
              <div className="metric-icon inventory-icon">📦</div>
              <div className="metric-info">
                <p className="metric-label">Inventory Items</p>
                <p className="metric-value">{inventoryData.length}</p>
                <p className="metric-change">Total stock</p>
              </div>
            </div>
            <div className="metric-card">
              <div className="metric-icon value-icon">💰</div>
              <div className="metric-info">
                <p className="metric-label">Total Value</p>
                <p className="metric-value">₹{(inventoryData.reduce((sum, item) => sum + (item.cost * item.quantity || 0), 0) / 1000).toFixed(1)}K</p>
                <p className="metric-change">Inventory value</p>
              </div>
            </div>
            <div className="metric-card">
              <div className="metric-icon status-icon">✓</div>
              <div className="metric-info">
                <p className="metric-label">System Status</p>
                <p className="metric-value">Active</p>
                <p className="metric-change">All systems operational</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="analytics-section">
          <h3 className="section-title">📊 Analytics & Insights</h3>
          
          <div className="charts-grid">
            {/* Crop Status Chart */}
            <div className="chart-card">
              <div className="chart-header">
                <h4>Crop Status Distribution</h4>
              </div>
              <div className="chart-body">
                {cropData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                      <Pie
                        data={cropStatusChart}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={70}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {cropStatusChart.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="no-data">No crop data available</p>
                )}
              </div>
            </div>

            {/* Inventory Category Chart */}
            <div className="chart-card">
              <div className="chart-header">
                <h4>Inventory by Category</h4>
              </div>
              <div className="chart-body">
                {inventoryData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={inventoryCategoryChart}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                      <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                      <YAxis />
                      <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #ccc" }} />
                      <Bar dataKey="value" fill="#8884d8" radius={[8, 8, 0, 0]}>
                        {inventoryCategoryChart.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="no-data">No inventory data available</p>
                )}
              </div>
            </div>
          </div>

          {/* Data Tables */}
          <div className="tables-section">
            {/* Crop Details Table */}
            {cropData.length > 0 && (
              <div className="table-card">
                <div className="table-header">
                  <h4>🌾 Recent Crops</h4>
                  <span className="table-count">{cropData.length} records</span>
                </div>
                <div className="table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Crop Type</th>
                        <th>Status</th>
                        <th>Area (acres)</th>
                        <th>Soil Type</th>
                        <th>Date Added</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cropData.slice(0, 5).map(crop => (
                        <tr key={crop.id} className="table-row">
                          <td><strong>{crop.cropType}</strong></td>
                          <td><span className={`status-badge ${crop.status}`}>{crop.status}</span></td>
                          <td>{crop.area}</td>
                          <td>{crop.soilType}</td>
                          <td>{new Date(crop.dateAdded?.toDate?.() || Date.now()).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Inventory Details Table */}
            {inventoryData.length > 0 && (
              <div className="table-card">
                <div className="table-header">
                  <h4>📦 Recent Inventory</h4>
                  <span className="table-count">{inventoryData.length} records</span>
                </div>
                <div className="table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Item Name</th>
                        <th>Category</th>
                        <th>Quantity</th>
                        <th>Unit Cost</th>
                        <th>Total Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inventoryData.slice(0, 5).map(item => (
                        <tr key={item.id} className="table-row">
                          <td><strong>{item.itemName}</strong></td>
                          <td><span className="category-badge">{item.category}</span></td>
                          <td>{item.quantity}</td>
                          <td>₹{item.cost}</td>
                          <td><strong>₹{(item.quantity * item.cost).toLocaleString()}</strong></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="management-section">
          <h3 className="section-title">Management Tools</h3>
          <div className="tools-grid">
            <button 
              className="tool-btn farms-tool"
              onClick={() => navigate("/farm-records")}
            >
              <span className="tool-icon">🌽</span>
              <span className="tool-label">Farm Records</span>
              <span className="tool-desc">Manage your farms</span>
            </button>
            <button 
              className="tool-btn crop-tool"
              onClick={() => navigate("/crop-management")}
            >
              <span className="tool-icon">🌾</span>
              <span className="tool-label">Crop Management</span>
              <span className="tool-desc">Track your crops</span>
            </button>
            <button 
              className="tool-btn inventory-tool"
              onClick={() => navigate("/inventory")}
            >
              <span className="tool-icon">📦</span>
              <span className="tool-label">Inventory</span>
              <span className="tool-desc">Stock management</span>
            </button>
            <button 
              className="tool-btn profile-tool"
              onClick={() => navigate("/profile")}
            >
              <span className="tool-icon">👤</span>
              <span className="tool-label">Profile</span>
              <span className="tool-desc">Account settings</span>
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="dashboard-footer">
        <p>&copy; 2026 AgriFarm Management System. All rights reserved.</p>
        <div className="footer-links">
          <a href="#help">Help</a>
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
