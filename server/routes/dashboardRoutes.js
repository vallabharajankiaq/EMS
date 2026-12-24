import { Router } from "express";
import { protect } from "../middlewares/auth";
import { dashboardController } from "../controllers/dashboardController";

const dashboardRoutes = Router();

dashboardRoutes.get("/", protect, dashboardController);

export default dashboardRoutes;