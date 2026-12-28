import { Router } from "express";
import { protect, protectAdmin } from "../middlewares/auth.js";
import { createPayslip, getPayslipById, getPayslips } from "../controllers/payslipController.js";

const payslipRoutes = Router();

payslipRoutes.post("/", protect, protectAdmin, createPayslip);
payslipRoutes.get("/", protect, getPayslips);
payslipRoutes.get("/:id", protect, getPayslipById);

export default payslipRoutes;