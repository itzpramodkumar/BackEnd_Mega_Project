import express from "express";
import {
  createSettingsSummary,
  getSettingsSummaries,
  updateSettingsSummary,
  deleteSettingsSummary,
} from "../controllers/settingsSummary.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

// Create Settings Summary
router.post("/", authMiddleware, createSettingsSummary);

// Get All Settings Summaries
router.get("/", authMiddleware, getSettingsSummaries);

// Update Settings Summary (by key)
router.put("/:key", authMiddleware, updateSettingsSummary);

// Delete Settings Summary (by key)
router.delete("/:key", authMiddleware, deleteSettingsSummary);

export default router;
