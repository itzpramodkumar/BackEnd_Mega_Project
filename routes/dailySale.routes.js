import express from "express";
import {
  createDailySale,
  getDailySales,
  getSingleSale,
  updateDailySale,
  deleteDailySale,
} from "../controllers/dailySale.controller.js";


const dsales = express.Router();

// CREATE daily sale
dsales.post("/createSale", createDailySale);

// GET all daily sales
dsales.get("/gateSale",getDailySales);

// GET single sale by ID
dsales.get("/:id", getSingleSale);

// UPDATE daily sale
dsales.put("/:id",updateDailySale);

// DELETE daily sale
dsales.delete("/:id", deleteDailySale);

export default dsales;
