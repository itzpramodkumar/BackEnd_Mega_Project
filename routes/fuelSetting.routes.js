import express from "express";
import {
  saveFuelSetting,
  getFuelSetting,
} from "../controllers/fuelSetting.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
const router = express.Router();
// Create OR Update Fuel Settings (single document)
router.post("/", authMiddleware, saveFuelSetting);
// Get Fuel Settings
router.get("/", authMiddleware, getFuelSetting);
export default router;


