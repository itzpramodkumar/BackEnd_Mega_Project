import express from "express";
import {
  createPayment,
  getPayments,
  getPaymentsByFuelType,
  updatePaymentStatus,
} from "../controllers/payment.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

// Create Payment
router.post("/", authMiddleware, createPayment);

// Get All Payments
router.get("/", authMiddleware, getPayments);

// Get Payments by Fuel Type
router.get("/fuel/:fuelType", authMiddleware, getPaymentsByFuelType);

// Update Payment Status
router.patch("/:id/status", authMiddleware, updatePaymentStatus);

export default router;
