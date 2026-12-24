import { Router } from "express";
import { protect } from "../middlewares/auth";
import { clockInOut, getAttendance } from "../controllers/attendanceController";

const attendanceRouter = Router();

attendanceRouter.get("/", protect, clockInOut);
attendanceRouter.get("/", protect, getAttendance);

export default attendanceRouter;