"use client";

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useEffect, useState } from "react";
import {
  getInventorySummaryApi,
  getPendingRequestsApi,
} from "../../api/admin.api";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [inventory, setInventory] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [inventoryRes, requestsRes] = await Promise.all([
          getInventorySummaryApi(),
          getPendingRequestsApi(),
        ]);
        setInventory(inventoryRes.data);
        setPendingRequests(requestsRes.data);
      } catch (err) {
        console.error("[v0] Failed to fetch dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const totalUnits = inventory.reduce((sum, item) => sum + item.totalUnits, 0);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="dashboard-layout">
      {/* Mobile Navigation */}
      <nav className="mobile-nav">
        <div className="mobile-nav-header">
          <Link to="/admin/dashboard" className="mobile-nav-brand">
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
          <Link to="/admin/dashboard" className="mobile-nav-item">Dashboard</Link>
          <Link to="/admin/inventory" className="mobile-nav-item">Inventory</Link>
          <Link to="/admin/requests" className="mobile-nav-item">Manage Requests</Link>
          <button onClick={handleLogout} className="mobile-nav-item" style={{background: 'none', border: 'none', textAlign: 'left', width: '100%'}}>Logout</button>
        </div>
      </nav>
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <Link to="/" className="sidebar-brand">
            <div className="brand-icon-sidebar">
              <img src="/blood-drop-icon.png" alt="Blood Drop" />
            </div>
            <span className="brand-name">Blood Deft</span>
          </Link>
        </div>

        <nav className="sidebar-nav">
          <Link to="/admin/dashboard" className="nav-item active">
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

          <Link to="/admin/inventory" className="nav-item">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M5 3C5 2.44772 5.44772 2 6 2H14C14.5523 2 15 2.44772 15 3V5H5V3Z"
                fill="currentColor"
              />
              <path
                d="M3 7C3 6.44772 3.44772 6 4 6H16C16.5523 6 17 6.44772 17 7V16C17 16.5523 16.5523 17 16 17H4C3.44772 17 3 16.5523 3 16V7Z"
                fill="currentColor"
              />
            </svg>
            Inventory
          </Link>

          <Link to="/admin/requests" className="nav-item">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M6 2C5.44772 2 5 2.44772 5 3V4H4C3.44772 4 3 4.44772 3 5V16C3 16.5523 3.44772 17 4 17H16C16.5523 17 17 16.5523 17 16V5C17 4.44772 16.5523 4 16 4H15V3C15 2.44772 14.5523 2 14 2C13.4477 2 13 2.44772 13 3V4H7V3C7 2.44772 6.55228 2 6 2Z"
                fill="currentColor"
              />
            </svg>
            Manage Requests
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
      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p className="dashboard-subtitle">
              Manage blood inventory and donation requests
            </p>
          </div>
        </div>

        {loading ? (
          <div className="loading-state">Loading...</div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="stats-grid">
              <div className="stat-card stat-card-red">
                <div className="stat-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div className="stat-content">
                  <p className="stat-label">Total Blood Units</p>
                  <h3 className="stat-value">{totalUnits}</h3>
                </div>
              </div>

              <div className="stat-card stat-card-blue">
                <div className="stat-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                </div>
                <div className="stat-content">
                  <p className="stat-label">Pending Requests</p>
                  <h3 className="stat-value">{pendingRequests.length}</h3>
                </div>
              </div>

              <div className="stat-card stat-card-green">
                <div className="stat-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M22 11.08V12a10 10 0 1 1-5.93-9.14"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                    <path
                      d="M22 4L12 14.01l-3-3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                </div>
                <div className="stat-content">
                  <p className="stat-label">Blood Types Available</p>
                  <h3 className="stat-value">{inventory.length}</h3>
                </div>
              </div>
            </div>

            {/* Inventory Overview */}
            <div className="section-card">
              <div className="section-header">
                <h2>Blood Inventory Overview</h2>
                <Link to="/admin/inventory" className="btn-link">
                  View All
                </Link>
              </div>

              <div className="inventory-grid">
                {inventory.length === 0 ? (
                  <p className="empty-state">No inventory data available</p>
                ) : (
                  inventory.map((item) => (
                    <div key={item._id} className="inventory-card">
                      <div className="blood-type-badge">{item._id}</div>
                      <p className="inventory-units">{item.totalUnits} units</p>
                      <div className="inventory-bar">
                        <div
                          className="inventory-bar-fill"
                          style={{
                            width: `${Math.min(
                              (item.totalUnits / 100) * 100,
                              100
                            )}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Recent Requests */}
            <div className="section-card">
              <div className="section-header">
                <h2>Recent Blood Requests</h2>
                <Link to="/admin/requests" className="btn-link">
                  Manage All
                </Link>
              </div>

              {pendingRequests.length === 0 ? (
                <p className="empty-state">No pending requests</p>
              ) : (
                <div className="requests-list">
                  {pendingRequests.slice(0, 5).map((req) => (
                    <div key={req._id} className="request-item">
                      <div className="request-info">
                        <span className="blood-type-tag">{req.bloodGroup}</span>
                        <span className="request-quantity">
                          {req.quantity} units
                        </span>
                        <span
                          className={`urgency-badge urgency-${req.urgency.toLowerCase()}`}
                        >
                          {req.urgency}
                        </span>
                      </div>
                      <div className="request-actions">
                        <Link to="/admin/requests" className="btn-small">
                          Review
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
