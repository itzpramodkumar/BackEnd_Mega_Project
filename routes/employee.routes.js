import express from "express";
import {
  createEmployee,
  getEmployees,
  updateEmployee,
  toggleEmployeeStatus,
} from "../controllers/employee.controller.js";



const employee = express.Router();

// Create Employee
employee.post("/createEmp", createEmployee);

// Get All Employees
employee.get("/getEmp", getEmployees);

// Update Employee
employee.put("/:id",  updateEmployee);

// Activate / Deactivate Employee
employee.patch("/:id/status",  toggleEmployeeStatus);

export default employee;
