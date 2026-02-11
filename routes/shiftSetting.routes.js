import express from "express";
import {
  createShiftSetting,
  getShiftSetting,
  updateShiftSetting,
} from "../controllers/shiftSetting.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

// Create Shift Settings (only once)
router.post("/", authMiddleware, createShiftSetting);

// Get Shift Settings
router.get("/", authMiddleware, getShiftSetting);

// Update Shift Settings
router.put("/", authMiddleware, updateShiftSetting);

export default router;
