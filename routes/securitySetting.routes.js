import express from "express";
import {
  createSecuritySetting,
  getSecuritySetting,
  updateSecuritySetting,
} from "../controllers/securitySetting.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

// Create Security Settings (usually only once)
router.post("/", authMiddleware, createSecuritySetting);

// Get Security Settings
router.get("/", authMiddleware, getSecuritySetting);

// Update Security Settings
router.put("/", authMiddleware, updateSecuritySetting);

export default router;
