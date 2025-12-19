import express from "express";
import {
  createRequest,
  approveRequest,
  rejectRequest,
  getMyRequests,
  getPendingRequests,
} from "../controllers/request.controller.js";
import { protect, authorizeRoles } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("REQUESTER"), createRequest);

router.put("/:id/approve", protect, authorizeRoles("ADMIN"), approveRequest);

router.put("/:id/reject", protect, authorizeRoles("ADMIN"), rejectRequest);

router.get("/my", protect, authorizeRoles("REQUESTER"), getMyRequests);

router.get("/pending", protect, authorizeRoles("ADMIN"), getPendingRequests);

export default router;
