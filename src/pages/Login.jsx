import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Login.css";

const Login = () => {
  const { signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      setError("");
      await signInWithGoogle();
      navigate("/dashboard");
    } catch (error) {
      console.error("Login error:", error);
      setError("Failed to sign in. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🌾 Agri Farm Manager</h1>
          <p>Digitize Your Farm Operations</p>
        </div>

        <div className="login-content">
          <h2>Welcome to Modern Agriculture</h2>
          <p className="subtitle">
            Manage your farm efficiently with real-time weather updates and cloud-based data management.
          </p>

          {error && <div className="error-message">{error}</div>}

          <button
            className="google-signin-btn"
            onClick={handleGoogleSignIn}
            disabled={loading}
          >
            {loading ? "Signing in..." : "🔐 Sign in with Google"}
          </button>

          <div className="features">
            <h3>Key Features:</h3>
            <ul>
              <li>✅ Real-time Weather Updates</li>
              <li>✅ Live Location Tracking</li>
              <li>✅ Farm Records Management</li>
              <li>✅ Cloud-based Storage</li>
              <li>✅ Secure Google Authentication</li>
            </ul>
          </div>
        </div>

        <div className="login-footer">
          <p>Your farm data is secure and private.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
