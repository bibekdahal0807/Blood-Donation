import api from "./axios";

export const createBloodRequestApi = (data) =>
  api.post("/requests", data);

export const getMyRequestsApi = () =>
  api.get("/requests/my");
