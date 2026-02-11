import express from "express";
import {
  createSystemSetting,
  getSystemSetting,
  updateSystemSetting,
} from "../controllers/systemSetting.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

// Create System Settings (only once)
router.post("/", authMiddleware, createSystemSetting);

// Get System Settings
router.get("/", authMiddleware, getSystemSetting);

// Update System Settings
router.put("/", authMiddleware, updateSystemSetting);

export default router;
