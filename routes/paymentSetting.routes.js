import express from "express";
import {
  createPaymentSetting,
  getPaymentSetting,
  updatePaymentSetting,
} from "../controllers/paymentSetting.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

// Create Payment Settings (only once ideally)
router.post("/", authMiddleware, createPaymentSetting);

// Get Payment Settings
router.get("/", authMiddleware, getPaymentSetting);

// Update Payment Settings
router.put("/", authMiddleware, updatePaymentSetting);

export default router;
