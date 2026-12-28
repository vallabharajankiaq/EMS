import { Router } from "express";
import { protect } from "../middlewares/auth.js";
import { dashboardController } from "../controllers/dashboardController.js";

const dashboardRoutes = Router();

dashboardRoutes.get("/", protect, dashboardController);

export default dashboardRoutes;