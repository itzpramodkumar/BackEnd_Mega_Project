import express from "express";
import {
  createInvoice,
  getInvoices,
  getInvoiceById,
} from "../controllers/invoice.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

// Create Invoice
router.post("/", authMiddleware, createInvoice);

// Get All Invoices
router.get("/", authMiddleware, getInvoices);

// Get Invoice By ID
router.get("/:id", authMiddleware, getInvoiceById);

export default router;
