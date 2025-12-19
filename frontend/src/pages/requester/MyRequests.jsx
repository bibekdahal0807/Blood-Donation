"use client";

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getMyRequestsApi } from "../../api/request.api";
import "./RequesterDashboard.css";

const MyRequests = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await getMyRequestsApi();
        setRequests(res.data);
      } catch (err) {
        console.error("[v0] Error loading requests:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  const filteredRequests =
    filter === "ALL"
      ? requests
      : requests.filter((req) => req.status === filter);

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

          <Link to="/requester/request" className="nav-item">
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

          <Link to="/requester/requests" className="nav-item active">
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
        <div className="page-header">
          <div>
            <h1>My Blood Requests</h1>
            <p className="page-subtitle">
              View and track all your blood requests
            </p>
          </div>
          <div className="page-actions">
            <Link to="/requester/request" className="btn-new-request">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 5V19M5 12H19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
              New Request
            </Link>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === "ALL" ? "active" : ""}`}
            onClick={() => setFilter("ALL")}
          >
            All ({requests.length})
          </button>
          <button
            className={`filter-tab ${filter === "PENDING" ? "active" : ""}`}
            onClick={() => setFilter("PENDING")}
          >
            Pending ({requests.filter((r) => r.status === "PENDING").length})
          </button>
          <button
            className={`filter-tab ${filter === "APPROVED" ? "active" : ""}`}
            onClick={() => setFilter("APPROVED")}
          >
            Approved ({requests.filter((r) => r.status === "APPROVED").length})
          </button>
          <button
            className={`filter-tab ${filter === "REJECTED" ? "active" : ""}`}
            onClick={() => setFilter("REJECTED")}
          >
            Rejected ({requests.filter((r) => r.status === "REJECTED").length})
          </button>
        </div>

        {loading ? (
          <div className="loading-state">Loading requests...</div>
        ) : filteredRequests.length === 0 ? (
          <div className="empty-state-card">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5V19M5 12H19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
              <rect
                x="2"
                y="2"
                width="20"
                height="20"
                rx="2"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
            <h3>No Requests Found</h3>
            <p>
              {filter === "ALL"
                ? "You haven't created any requests yet"
                : `No ${filter.toLowerCase()} requests`}
            </p>
            <Link to="/requester/request" className="btn-create-empty">
              Create Your First Request
            </Link>
          </div>
        ) : (
          <div className="my-requests-grid">
            {filteredRequests.map((req) => (
              <div key={req._id} className="my-request-card">
                <div className="my-request-header">
                  <div className="blood-type-badge-large">{req.bloodGroup}</div>
                  <span
                    className={`status-badge-large status-${req.status.toLowerCase()}`}
                  >
                    {req.status}
                  </span>
                </div>

                <div className="my-request-body">
                  <div className="request-detail">
                    <span className="detail-label">Quantity</span>
                    <span className="detail-value">{req.quantity} units</span>
                  </div>

                  <div className="request-detail">
                    <span className="detail-label">Urgency</span>
                    <span
                      className={`urgency-badge urgency-${req.urgency.toLowerCase()}`}
                    >
                      {req.urgency}
                    </span>
                  </div>

                  <div className="request-detail">
                    <span className="detail-label">Requested</span>
                    <span className="detail-value">
                      {new Date(req.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  {req.status === "REJECTED" && req.rejectionReason && (
                    <div className="rejection-reason">
                      <span className="detail-label">Rejection Reason:</span>
                      <p className="rejection-text">{req.rejectionReason}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyRequests;
