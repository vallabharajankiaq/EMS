import { Router } from "express";
import { protect, protectAdmin } from "../middlewares/auth.js";
import { getProfile, updateProfile } from "../controllers/profileController.js";

const profileRouter = Router();

profileRouter.get("/", protect, getProfile);
profileRouter.post("/", protect, protectAdmin, updateProfile);

export default profileRouter;