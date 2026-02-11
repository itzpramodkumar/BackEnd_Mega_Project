import SettingsSummary from "../models/settingsSummary.model.js";

/* =========================
   CREATE SETTINGS SUMMARY
========================= */
export const createSettingsSummary = async (req, res) => {
  try {
    const { title, status, key } = req.body;

    // unique key check
    const exists = await SettingsSummary.findOne({ key });
    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Settings summary with this key already exists",
      });
    }

    const summary = await SettingsSummary.create({
      title,
      status,
      key,
    });

    res.status(201).json({
      success: true,
      message: "Settings summary created successfully",
      data: summary,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating settings summary",
      error: error.message,
    });
  }
};

/* =========================
   GET ALL SETTINGS SUMMARY
========================= */
export const getSettingsSummaries = async (req, res) => {
  try {
    const summaries = await SettingsSummary.find().sort({
      createdAt: 1,
    });

    res.status(200).json({
      success: true,
      data: summaries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching settings summary",
      error: error.message,
    });
  }
};

/* =========================
   UPDATE SETTINGS SUMMARY
========================= */
export const updateSettingsSummary = async (req, res) => {
  try {
    const { key } = req.params;

    const updated = await SettingsSummary.findOneAndUpdate(
      { key },
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Settings summary not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Settings summary updated successfully",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating settings summary",
      error: error.message,
    });
  }
};

/* =========================
   DELETE SETTINGS SUMMARY
========================= */
export const deleteSettingsSummary = async (req, res) => {
  try {
    const { key } = req.params;

    const deleted = await SettingsSummary.findOneAndDelete({
      key,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Settings summary not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Settings summary deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting settings summary",
      error: error.message,
    });
  }
};
