import { Router } from "express";
import { protect, protectAdmin } from "../middlewares/auth.js";
import { createLeave, getLeaves, updateLeaveStatus } from "../controllers/LeaveController.js";

const leaveRoutes = Router();

leaveRoutes.post("/", protect, createLeave);
leaveRoutes.get("/", protect, getLeaves);
leaveRoutes.patch("/", protect, protectAdmin, updateLeaveStatus);

export default leaveRoutes;