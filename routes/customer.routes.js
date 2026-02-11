import express from "express";
import {
  createCustomer,
  getCustomers,
  addLedgerEntry,
  toggleCustomerStatus,
} from "../controllers/customer.controller.js";

const customer = express.Router();

// Create Customer
customer.post("/createcustomer",  createCustomer);

// Get All Customers
customer.get("/getcustomer", getCustomers);

// Add Ledger Entry (Credit / Debit)
customer.post("/:id/ledger", addLedgerEntry);

// Activate / Deactivate Customer
customer.patch("/:id/status/togglecustomerstatus", toggleCustomerStatus);

export default customer;
