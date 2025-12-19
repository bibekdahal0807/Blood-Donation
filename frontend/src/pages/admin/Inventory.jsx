"use client";

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getInventorySummaryApi } from "../../api/admin.api";
import "./Admin.css";

const Inventory = () => {
  const { logout} = useAuth();
  const navigate = useNavigate();
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const res = await getInventorySummaryApi();
        setInventory(res.data);
      } catch (err) {
        setError("Failed to load inventory");
        console.error("[v0] Error fetching inventory:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchInventory();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const totalUnits = inventory.reduce((sum, item) => sum + item.totalUnits, 0);

  const getStatusColor = (units) => {
    if (units >= 50) return "status-high";
    if (units >= 20) return "status-medium";
    return "status-low";
  };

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
          <Link to="/admin/dashboard" className="nav-item">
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

          <Link to="/admin/inventory" className="nav-item active">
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
            <h1>Blood Inventory</h1>
            <p className="dashboard-subtitle">
              Manage and monitor blood bank inventory levels
            </p>
          </div>
          <div className="page-stats">
            <span className="stat-highlight">{totalUnits} Total Units</span>
          </div>
        </div>

        {loading ? (
          <div className="loading-state">Loading inventory...</div>
        ) : error ? (
          <div className="error-message">{error}</div>
        ) : (
          <div className="inventory-container">
            {inventory.length === 0 ? (
              <div className="empty-state-card">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <path
                    d="M16 21V5C16 4.46957 15.7893 3.96086 15.4142 3.58579C15.0391 3.21071 14.5304 3 14 3H10C9.46957 3 8.96086 3.21071 8.58579 3.58579C8.21071 3.96086 8 4.46957 8 5V21"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
                <h3>No Inventory Data</h3>
                <p>There are currently no blood units in the inventory</p>
              </div>
            ) : (
              <div className="inventory-detailed-grid">
                {inventory.map((item) => (
                  <div key={item._id} className="inventory-detailed-card">
                    <div className="inventory-card-header">
                      <div className="blood-type-large">{item._id}</div>
                      <span
                        className={`status-indicator ${getStatusColor(
                          item.totalUnits
                        )}`}
                      >
                        {item.totalUnits >= 50
                          ? "Sufficient"
                          : item.totalUnits >= 20
                          ? "Moderate"
                          : "Low Stock"}
                      </span>
                    </div>

                    <div className="inventory-card-body">
                      <div className="units-display">
                        <span className="units-number">{item.totalUnits}</span>
                        <span className="units-label">units available</span>
                      </div>

                      <div className="progress-bar-container">
                        <div className="progress-bar">
                          <div
                            className={`progress-fill ${getStatusColor(
                              item.totalUnits
                            )}`}
                            style={{
                              width: `${Math.min(
                                (item.totalUnits / 100) * 100,
                                100
                              )}%`,
                            }}
                          ></div>
                        </div>
                        <span className="progress-label">
                          {Math.round((item.totalUnits / 100) * 100)}% of target
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Inventory;
