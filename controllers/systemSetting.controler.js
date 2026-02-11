import SystemSetting from "../models/systemSetting.model.js";

/* =========================
   CREATE SYSTEM SETTINGS
   (Only once)
========================= */
export const createSystemSetting = async (req, res) => {
  try {
    const exists = await SystemSetting.findOne();
    if (exists) {
      return res.status(400).json({
        success: false,
        message: "System settings already exist",
      });
    }

    const setting = await SystemSetting.create(req.body);

    res.status(201).json({
      success: true,
      message: "System settings created successfully",
      data: setting,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating system settings",
      error: error.message,
    });
  }
};

/* =========================
   GET SYSTEM SETTINGS
========================= */
export const getSystemSetting = async (req, res) => {
  try {
    const setting = await SystemSetting.findOne();

    if (!setting) {
      return res.status(404).json({
        success: false,
        message: "System settings not found",
      });
    }

    res.status(200).json({
      success: true,
      data: setting,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching system settings",
      error: error.message,
    });
  }
};

/* =========================
   UPDATE SYSTEM SETTINGS
========================= */
export const updateSystemSetting = async (req, res) => {
  try {
    const updatedSetting = await SystemSetting.findOneAndUpdate(
      {},
      req.body,
      { new: true }
    );

    if (!updatedSetting) {
      return res.status(404).json({
        success: false,
        message: "System settings not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "System settings updated successfully",
      data: updatedSetting,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating system settings",
      error: error.message,
    });
  }
};
