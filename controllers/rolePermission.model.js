import RolePermission from "../models/rolePermission.model.js";

/* =========================
   CREATE ROLE PERMISSIONS
   (Usually only once)
========================= */
export const createRolePermission = async (req, res) => {
  try {
    const exists = await RolePermission.findOne();
    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Role permissions already exist",
      });
    }

    const rolePermission = await RolePermission.create(req.body);

    res.status(201).json({
      success: true,
      message: "Role permissions created successfully",
      data: rolePermission,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating role permissions",
      error: error.message,
    });
  }
};

/* =========================
   GET ALL ROLE PERMISSIONS
========================= */
export const getRolePermission = async (req, res) => {
  try {
    const rolePermission = await RolePermission.findOne();

    if (!rolePermission) {
      return res.status(404).json({
        success: false,
        message: "Role permissions not found",
      });
    }

    res.status(200).json({
      success: true,
      data: rolePermission,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching role permissions",
      error: error.message,
    });
  }
};

/* =========================
   UPDATE ROLE PERMISSIONS
========================= */
export const updateRolePermission = async (req, res) => {
  try {
    const updated = await RolePermission.findOneAndUpdate(
      {},
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Role permissions not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Role permissions updated successfully",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating role permissions",
      error: error.message,
    });
  }
};
