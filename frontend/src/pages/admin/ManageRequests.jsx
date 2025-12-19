"use client";

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  getPendingRequestsApi,
  approveRequestApi,
  rejectRequestApi,
} from "../../api/admin.api";
import "./Admin.css";

const ManageRequests = () => {
  const { logout} = useAuth();
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const loadRequests = async () => {
    setLoading(true);
    try {
      const res = await getPendingRequestsApi();
      setRequests(res.data);
    } catch (err) {
      console.error("[v0] Error loading requests:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleApprove = async (id) => {
    setProcessing(id);
    try {
      await approveRequestApi(id);
      await loadRequests();
    } catch (err) {
      alert("Failed to approve request");
      console.error("[v0] Error approving request:", err);
    } finally {
      setProcessing(null);
    }
  };

  const handleRejectClick = (request) => {
    setSelectedRequest(request);
    setShowRejectModal(true);
  };

  const handleRejectSubmit = async () => {
    if (!rejectionReason.trim()) {
      alert("Please provide a rejection reason");
      return;
    }

    setProcessing(selectedRequest._id);
    try {
      await rejectRequestApi(selectedRequest._id, rejectionReason);
      setShowRejectModal(false);
      setRejectionReason("");
      setSelectedRequest(null);
      await loadRequests();
    } catch (err) {
      alert("Failed to reject request");
      console.error("[v0] Error rejecting request:", err);
    } finally {
      setProcessing(null);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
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

          <Link to="/admin/requests" className="nav-item active">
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
            <h1>Manage Blood Requests</h1>
            <p className="dashboard-subtitle">
              Review and process blood donation requests
            </p>
          </div>
          <div className="page-stats">
            <span className="stat-highlight">{requests.length} Pending</span>
          </div>
        </div>

        {loading ? (
          <div className="loading-state">Loading requests...</div>
        ) : requests.length === 0 ? (
          <div className="empty-state-card">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 11l3 3L22 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <path
                d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
            <h3>No Pending Requests</h3>
            <p>All blood requests have been processed</p>
          </div>
        ) : (
          <div className="requests-container">
            {requests.map((req) => (
              <div key={req._id} className="request-card">
                <div className="request-card-header">
                  <div className="request-main-info">
                    <div className="blood-type-display">{req.bloodGroup}</div>
                    <div className="request-details">
                      <h3 className="requester-name">
                        Request #{req._id.slice(-6)}
                      </h3>
                      <p className="request-meta">
                        Requested {new Date(req.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`urgency-tag urgency-${req.urgency.toLowerCase()}`}
                  >
                    {req.urgency}
                  </span>
                </div>

                <div className="request-card-body">
                  <div className="info-row">
                    <span className="info-label">Quantity Needed</span>
                    <span className="info-value">{req.quantity} units</span>
                  </div>

                  <div className="info-row">
                    <span className="info-label">Blood Type</span>
                    <span className="info-value">{req.bloodGroup}</span>
                  </div>

                  <div className="info-row">
                    <span className="info-label">Status</span>
                    <span className="status-badge status-pending">
                      {req.status}
                    </span>
                  </div>
                </div>

                <div className="request-card-actions">
                  <button
                    onClick={() => handleRejectClick(req)}
                    className="btn-reject"
                    disabled={processing === req._id}
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => handleApprove(req._id)}
                    className="btn-approve"
                    disabled={processing === req._id}
                  >
                    {processing === req._id ? "Processing..." : "Approve"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Rejection Modal */}
        {showRejectModal && (
          <div
            className="modal-overlay"
            onClick={() => setShowRejectModal(false)}
          >
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Reject Request</h3>
                <button
                  className="modal-close"
                  onClick={() => setShowRejectModal(false)}
                >
                  ×
                </button>
              </div>

              <div className="modal-body">
                <p className="modal-description">
                  Please provide a reason for rejecting this blood request for{" "}
                  {selectedRequest?.bloodGroup} blood type.
                </p>

                <div className="form-group">
                  <label htmlFor="rejection-reason">Rejection Reason</label>
                  <textarea
                    id="rejection-reason"
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Enter the reason for rejection..."
                    rows="4"
                    disabled={processing}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button
                  onClick={() => setShowRejectModal(false)}
                  className="btn-cancel"
                  disabled={processing}
                >
                  Cancel
                </button>
                <button
                  onClick={handleRejectSubmit}
                  className="btn-reject"
                  disabled={processing}
                >
                  {processing ? "Submitting..." : "Confirm Rejection"}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ManageRequests;
