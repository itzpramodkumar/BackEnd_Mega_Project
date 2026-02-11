import SecuritySetting from "../models/securitySetting.model.js";

/* =========================
   CREATE SECURITY SETTINGS
   (Usually only once)
========================= */
export const createSecuritySetting = async (req, res) => {
  try {
    const exists = await SecuritySetting.findOne();
    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Security settings already exist",
      });
    }

    const setting = await SecuritySetting.create(req.body);

    res.status(201).json({
      success: true,
      message: "Security settings created successfully",
      data: setting,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating security settings",
      error: error.message,
    });
  }
};

/* =========================
   GET SECURITY SETTINGS
========================= */
export const getSecuritySetting = async (req, res) => {
  try {
    const setting = await SecuritySetting.findOne();

    if (!setting) {
      return res.status(404).json({
        success: false,
        message: "Security settings not found",
      });
    }

    res.status(200).json({
      success: true,
      data: setting,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching security settings",
      error: error.message,
    });
  }
};

/* =========================
   UPDATE SECURITY SETTINGS
========================= */
export const updateSecuritySetting = async (req, res) => {
  try {
    const updatedSetting = await SecuritySetting.findOneAndUpdate(
      {},
      req.body,
      { new: true }
    );

    if (!updatedSetting) {
      return res.status(404).json({
        success: false,
        message: "Security settings not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Security settings updated successfully",
      data: updatedSetting,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating security settings",
      error: error.message,
    });
  }
};
