"use client";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { createDonorProfileApi } from "../../api/donor.api";
import "./DonorDashboard.css";

const DonorProfile = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [bloodGroup, setBloodGroup] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);

    try {
      await createDonorProfileApi({ bloodGroup });
      setSuccess(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Error creating profile. Please try again."
      );
      console.error("[v0] Error creating donor profile:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="donor-layout">
      {/* Mobile Navigation */}
      <nav className="mobile-nav">
        <div className="mobile-nav-header">
          <Link to="/donor/dashboard" className="mobile-nav-brand">
            <div className="brand-icon-sidebar">
              <img src="/blood-drop-icon.png" alt="Blood Drop" />
            </div>
            <span>Blood Deft</span>
          </Link>
          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            ☰
          </button>
        </div>
        <div className={`mobile-nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <Link to="/donor/dashboard" className="mobile-nav-item">Dashboard</Link>
          <Link to="/donor/profile" className="mobile-nav-item">My Profile</Link>
          <Link to="/donor/donate" className="mobile-nav-item">Donate Blood</Link>
          <button onClick={handleLogout} className="mobile-nav-item" style={{background: 'none', border: 'none', textAlign: 'left', width: '100%'}}>Logout</button>
        </div>
      </nav>
      {/* Sidebar */}
      <aside className="donor-sidebar">
        <div className="sidebar-header">
          <Link to="/donor/dashboard" className="sidebar-brand">
            <div className="brand-icon-sidebar">
              <img src="/blood-drop-icon.png" alt="Blood Drop" />
            </div>
            <span className="brand-name">Blood Deft</span>
          </Link>
        </div>

        <nav className="sidebar-nav">
          <Link to="/donor/dashboard" className="nav-item">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M3 4C3 3.44772 3.44772 3 4 3H7C7.55228 3 8 3.44772 8 4V7C8 7.55228 7.55228 8 7 8H4C3.44772 8 3 7.55228 3 7V4Z"
                fill="currentColor"
              />
              <path
                d="M3 13C3 12.4477 3.44772 12 4 12H7C7.55228 12 8 12.4477 8 13V16C8 16.5523 7.55228 17 7 17H4C3.44772 17 3 16.5523 3 16V13Z"
                fill="currentColor"
              />
              <path
                d="M12 4C12 3.44772 12.4477 3 13 3H16C16.5523 3 17 3.44772 17 4V7C17 7.55228 16.5523 8 16 8H13C12.4477 8 12 7.55228 12 7V4Z"
                fill="currentColor"
              />
              <path
                d="M12 13C12 12.4477 12.4477 12 13 12H16C16.5523 12 17 12.4477 17 13V16C17 16.5523 16.5523 17 16 17H13C12.4477 17 12 16.5523 12 16V13Z"
                fill="currentColor"
              />
            </svg>
            Dashboard
          </Link>

          <Link to="/donor/profile" className="nav-item active">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z"
                fill="currentColor"
              />
              <path
                d="M10 12C5.58172 12 2 14.6863 2 18C2 19.1046 2.89543 20 4 20H16C17.1046 20 18 19.1046 18 18C18 14.6863 14.4183 12 10 12Z"
                fill="currentColor"
              />
            </svg>
            My Profile
          </Link>

          <Link to="/donor/donate" className="nav-item">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                fill="currentColor"
              />
            </svg>
            Donate Blood
          </Link>
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="btn-logout">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M3 3C3 2.44772 3.44772 2 4 2H11C11.5523 2 12 2.44772 12 3V6H10V4H5V16H10V14H12V17C12 17.5523 11.5523 18 11 18H4C3.44772 18 3 17.5523 3 17V3Z"
                fill="currentColor"
              />
              <path
                d="M14 10L17 7L14 4V6H8V8H14V10Z"
                fill="currentColor"
                transform="translate(3, 0)"
              />
            </svg>
            Logout
          </button>
        </div>
      </aside>

      <main className="donor-main">
        <div className="page-header-simple">
          <h1>Donor Profile</h1>
          <p className="page-subtitle">
            Set up or update your donor information
          </p>
        </div>

        <div className="profile-container">
          <div className="profile-card">
            <h2>Blood Type Information</h2>
            <p className="profile-description">
              Please select your blood type to create your donor profile
            </p>

            {success && (
              <div className="success-message">
                Profile created successfully!
              </div>
            )}
            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit} className="profile-form">
              <div className="blood-group-selector">
                {bloodGroups.map((group) => (
                  <label
                    key={group}
                    className={`blood-option ${
                      bloodGroup === group ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="bloodGroup"
                      value={group}
                      checked={bloodGroup === group}
                      onChange={(e) => setBloodGroup(e.target.value)}
                      disabled={loading}
                    />
                    <span className="blood-group-label">{group}</span>
                  </label>
                ))}
              </div>

              <button
                type="submit"
                className="btn-submit"
                disabled={loading || !bloodGroup}
              >
                {loading ? "Saving..." : "Save Profile"}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DonorProfile;
