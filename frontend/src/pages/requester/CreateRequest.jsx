"use client";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { createBloodRequestApi } from "../../api/request.api";
import "./RequesterDashboard.css";

const CreateRequest = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    bloodGroup: "",
    quantity: "",
    urgency: "MEDIUM",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await createBloodRequestApi({
        bloodGroup: form.bloodGroup,
        quantity: Number(form.quantity),
        urgency: form.urgency,
      });
      navigate("/requester/requests");
    } catch (err) {
      setError(
        err.response?.data?.message || "Request failed. Please try again."
      );
      console.error("[v0] Error creating request:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="requester-layout">
      {/* Mobile Navigation */}
      <nav className="mobile-nav">
        <div className="mobile-nav-header">
          <Link to="/requester/dashboard" className="mobile-nav-brand">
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
          <Link to="/requester/dashboard" className="mobile-nav-item">Dashboard</Link>
          <Link to="/requester/request" className="mobile-nav-item">Create Request</Link>
          <Link to="/requester/requests" className="mobile-nav-item">My Requests</Link>
          <button onClick={handleLogout} className="mobile-nav-item" style={{background: 'none', border: 'none', textAlign: 'left', width: '100%'}}>Logout</button>
        </div>
      </nav>
      {/* Sidebar */}
      <aside className="requester-sidebar">
        <div className="sidebar-header">
          <Link to="/" className="sidebar-brand">
            <div className="brand-icon-sidebar">
              <img src="/blood-drop-icon.png" alt="Blood Drop" />
            </div>
            <span className="brand-name">Blood Deft</span>
          </Link>
        </div>

        <nav className="sidebar-nav">
          <Link to="/requester/dashboard" className="nav-item">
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

          <Link to="/requester/request" className="nav-item active">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 5V15M5 10H15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
              <rect
                x="2"
                y="2"
                width="16"
                height="16"
                rx="2"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
            Create Request
          </Link>

          <Link to="/requester/requests" className="nav-item">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M6 2C5.44772 2 5 2.44772 5 3V4H4C3.44772 4 3 4.44772 3 5V16C3 16.5523 3.44772 17 4 17H16C16.5523 17 17 16.5523 17 16V5C17 4.44772 16.5523 4 16 4H15V3C15 2.44772 14.5523 2 14 2C13.4477 2 13 2.44772 13 3V4H7V3C7 2.44772 6.55228 2 6 2Z"
                fill="currentColor"
              />
            </svg>
            My Requests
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

      {/* Main Content */}
      <main className="requester-main">
        <div className="page-header-simple">
          <h1>Create Blood Request</h1>
          <p className="page-subtitle">
            Submit a new blood request to the blood bank
          </p>
        </div>

        <div className="request-form-container">
          <div className="request-form-card">
            <div className="form-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                <path
                  d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                  fill="currentColor"
                />
              </svg>
            </div>

            <h2>Request Blood</h2>
            <p className="form-description">
              Fill in the details for your blood request
            </p>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit} className="request-form">
              <div className="form-group">
                <label htmlFor="bloodGroup">Blood Type *</label>
                <select
                  id="bloodGroup"
                  name="bloodGroup"
                  value={form.bloodGroup}
                  onChange={handleChange}
                  required
                  disabled={loading}
                >
                  <option value="">Select blood type</option>
                  {bloodGroups.map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="quantity">Quantity (units) *</label>
                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min="1"
                  max="50"
                  placeholder="Enter number of units needed"
                  value={form.quantity}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
                <span className="input-hint">
                  Specify the number of blood units required
                </span>
              </div>

              <div className="form-group">
                <label htmlFor="urgency">Urgency Level *</label>
                <div className="urgency-options">
                  <label
                    className={`urgency-option ${
                      form.urgency === "LOW" ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="urgency"
                      value="LOW"
                      checked={form.urgency === "LOW"}
                      onChange={handleChange}
                      disabled={loading}
                    />
                    <span className="urgency-label urgency-low">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                        />
                        <path
                          d="M12 16h.01"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M12 8v4"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      Low
                    </span>
                  </label>

                  <label
                    className={`urgency-option ${
                      form.urgency === "MEDIUM" ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="urgency"
                      value="MEDIUM"
                      checked={form.urgency === "MEDIUM"}
                      onChange={handleChange}
                      disabled={loading}
                    />
                    <span className="urgency-label urgency-medium">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          fill="none"
                        />
                        <path
                          d="M12 9v4M12 17h.01"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      Medium
                    </span>
                  </label>

                  <label
                    className={`urgency-option ${
                      form.urgency === "HIGH" ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="urgency"
                      value="HIGH"
                      checked={form.urgency === "HIGH"}
                      onChange={handleChange}
                      disabled={loading}
                    />
                    <span className="urgency-label urgency-high">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle cx="12" cy="12" r="10" fill="currentColor" />
                        <path
                          d="M12 8v4M12 16h.01"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      High
                    </span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="btn-submit-request"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit Request"}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CreateRequest;
