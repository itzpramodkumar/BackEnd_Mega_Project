import express from "express";
import {
  saveFuelStock,
  getFuelStocks,
  getFuelStockByType,
} from "../controllers/fuelStock.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

// Create OR Update Fuel Stock (per fuelType)
router.post("/", authMiddleware, saveFuelStock);

// Get All Fuel Stocks
router.get("/", authMiddleware, getFuelStocks);

// Get Fuel Stock by Fuel Type
router.get("/:fuelType", authMiddleware, getFuelStockByType);

export default router;
