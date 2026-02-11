import ShiftSetting from "../models/shiftSetting.model.js";

/* =========================
   CREATE SHIFT SETTINGS
   (Only once)
========================= */
export const createShiftSetting = async (req, res) => {
  try {
    const exists = await ShiftSetting.findOne();
    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Shift settings already exist",
      });
    }

    const setting = await ShiftSetting.create(req.body);

    res.status(201).json({
      success: true,
      message: "Shift settings created successfully",
      data: setting,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating shift settings",
      error: error.message,
    });
  }
};

/* =========================
   GET SHIFT SETTINGS
========================= */
export const getShiftSetting = async (req, res) => {
  try {
    const setting = await ShiftSetting.findOne();

    if (!setting) {
      return res.status(404).json({
        success: false,
        message: "Shift settings not found",
      });
    }

    res.status(200).json({
      success: true,
      data: setting,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching shift settings",
      error: error.message,
    });
  }
};

/* =========================
   UPDATE SHIFT SETTINGS
========================= */
export const updateShiftSetting = async (req, res) => {
  try {
    const updatedSetting = await ShiftSetting.findOneAndUpdate(
      {},
      req.body,
      { new: true }
    );

    if (!updatedSetting) {
      return res.status(404).json({
        success: false,
        message: "Shift settings not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Shift settings updated successfully",
      data: updatedSetting,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating shift settings",
      error: error.message,
    });
  }
};
