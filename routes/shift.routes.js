import express from "express";
import {
  createShift,
  getShifts,
  getSingleShift,
  updateShift,
  deleteShift,
} from "../controllers/shift.controller.js";



const shift = express.Router();

// CREATE SHIFT
shift.post("/createshift", createShift);

// GET ALL SHIFTS
shift.get("/getshift", getShifts);

// DELETE SHIFT
shift.delete("/delete/:id", deleteShift);

export default shift;
