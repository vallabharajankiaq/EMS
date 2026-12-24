import { Router } from "express";
import { protect, protectAdmin } from "../middlewares/auth";
import { createPayslip, getPayslipById, getPayslips } from "../controllers/payslipController";

const payslipRoutes = Router();

payslipRoutes.post("/", protect, protectAdmin, createPayslip);
payslipRoutes.get("/", protect, getPayslips);
payslipRoutes.get("/:id", protect, getPayslipById);

export default payslipRoutes;