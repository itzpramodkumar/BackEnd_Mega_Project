import express from "express";
import {
  createFuelPurchase,
  getFuelPurchases,
  getFuelPurchasesByFuelType,
  deleteFuelPurchase,
} from "../controllers/fuelPurchase.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

// Create Fuel Purchase
router.post("/", authMiddleware, createFuelPurchase);

// Get All Fuel Purchases
router.get("/", authMiddleware, getFuelPurchases);

// Get Fuel Purchases by Fuel Type
router.get("/fuel/:fuelType", authMiddleware, getFuelPurchasesByFuelType);

// Delete Fuel Purchase
router.delete("/:id", authMiddleware, deleteFuelPurchase);

export default router;
