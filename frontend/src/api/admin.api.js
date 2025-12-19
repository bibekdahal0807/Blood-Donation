import api from "./axios";

export const getInventorySummaryApi = () =>
  api.get("/inventory/summary");

export const getPendingRequestsApi = () =>
  api.get("/requests/pending");

export const approveRequestApi = (id) =>
  api.put(`/requests/${id}/approve`);

export const rejectRequestApi = (id, reason) =>
  api.put(`/requests/${id}/reject`, { reason });
