import mongoose from "mongoose";

/* =====================
   PERMISSION SUB-SCHEMA
====================== */
const permissionSchema = new mongoose.Schema(
  {
    dashboard: { type: Boolean, default: false },
    sales: { type: Boolean, default: false },
    fuel: { type: Boolean, default: false },
    reports: { type: Boolean, default: false },
    billing: { type: Boolean, default: false },
    payments: { type: Boolean, default: false },
    employees: { type: Boolean, default: false },
    settings: { type: Boolean, default: false },
  },
  { _id: false }
);

/* =====================
   ROLE SUB-SCHEMA
====================== */
const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    permissions: {
      type: permissionSchema,
      required: true,
    },
  },
  { _id: false }
);

/* =====================
   MAIN ROLE PERMISSION
====================== */
const rolePermissionSchema = new mongoose.Schema(
  {
    roles: {
      type: [roleSchema],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const RolePermission = mongoose.model(
  "RolePermission",
  rolePermissionSchema
);

export default RolePermission;
