import api from "./axios";

export const createDonorProfileApi = (data) =>
  api.post("/donor/profile", data);

export const donateBloodApi = (data) =>
  api.post("/donor/donate", data);
