import express from "express";
import {
  saveNotificationSetting,
  getNotificationSetting,
} from "../controllers/notificationSetting.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

// Create OR Update Notification Settings (single document)
router.post("/", authMiddleware, saveNotificationSetting);

// Get Notification Settings
router.get("/", authMiddleware, getNotificationSetting);

export default router;
