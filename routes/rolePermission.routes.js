import express from "express";
import {
  createRolePermission,
  getRolePermission,
  updateRolePermission,
} from "../controllers/rolePermission.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

// Create Role Permissions (usually one time)
router.post("/", authMiddleware, createRolePermission);

// Get Role Permissions
router.get("/", authMiddleware, getRolePermission);

// Update Role Permissions
router.put("/", authMiddleware, updateRolePermission);

export default router;
