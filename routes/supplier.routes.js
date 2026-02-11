import express from "express";
import {
  createSupplier,
  getSuppliers,
  getSingleSupplier,
  updateSupplier,
  updateSupplierDue,
  deleteSupplier,
} from "../controllers/supplier.controller.js";


const sup = express.Router();

// CREATE SUPPLIER
 sup.post("/createSup",createSupplier);

// GET ALL SUPPLIERS
sup.get("/getSup",getSuppliers);

// GET SINGLE SUPPLIER
sup.get("/:id",getSingleSupplier);

// UPDATE SUPPLIER
sup.put("/:id",updateSupplier);

// // UPDATE SUPPLIER DUE AMOUNT
// SuppressedError.patch("/:id/due",updateSupplierDue);

// // DELETE SUPPLIER
// sup.delete("/:id",deleteSupplier);

export default sup;
