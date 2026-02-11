import express from "express";
import {
  createExpense,
  getExpenses,
  getExpensesByDate,
  deleteExpense,
} from "../controllers/expense.controller.js";
const exp = express.Router();
// Create Expense
exp.post("/createExp", createExpense);
// Get All Expenses
exp.get("/getExp", getExpenses);
// Get Expenses by Date Range
exp.get("/filter",  getExpensesByDate);
// Delete Expense
exp.delete("/:id",  deleteExpense);
export default exp;
