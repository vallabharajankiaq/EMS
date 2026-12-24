import express from "express";
import cors from "cors";
import "dotenv/config";
import multer from "multer";
import connectDB from "./config/db.js";
import authRouter from "./routes/authRouter.js";
import employeeRouter from "./routes/employeeRoutes.js";
import profileRouter from "./routes/profileRouter.js";
import attendanceRouter from "./routes/attendanceRouter.js";
import leaveRoutes from "./routes/leaveRoutes.js";
import payslipRoutes from "./routes/payslipRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

const app = express();

const PORT = process.env.PORT;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(multer().none());

//Routes
app.get("/",(req,res) => {
    res.send('Server is Running');
})
app.use("/api/auth", authRouter);
app.use("/api/employees", employeeRouter);
app.use("/api/profile", profileRouter);
app.use("/api/attendance", attendanceRouter);
app.use("/api/leave", leaveRoutes);
app.use("/api/payslip", payslipRoutes);
app.use("/api/dashboard", dashboardRoutes);

await connectDB();
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
})