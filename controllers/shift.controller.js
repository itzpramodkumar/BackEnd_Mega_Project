import Shift from "../models/shift.profile.model.js";

/* =========================
   CREATE SHIFT
========================= */
export const createShift = async (req, res) => {
  try {
    const { name, time, employee } = req.body;

    const shift = await Shift.create({
      name,
      time,
      employee,
    });

    res.status(201).json({
      success: true,
      message: "Shift created successfully",
      data: shift,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating shift",
      error: error.message,
    });
  }
};

/* =========================
   GET ALL SHIFTS
========================= */
export const getShifts = async (req, res) => {
  try {
    const shifts = await Shift.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: shifts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching shifts",
      error: error.message,
    });
  }
};

/* =========================
   GET SINGLE SHIFT
========================= */
export const getSingleShift = async (req, res) => {
  try {
    const shift = await Shift.findById(req.params.id);

    if (!shift) {
      return res.status(404).json({
        success: false,
        message: "Shift not found",
      });
    }

    res.status(200).json({
      success: true,
      data: shift,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching shift",
      error: error.message,
    });
  }
};

/* =========================
   UPDATE SHIFT
========================= */
export const updateShift = async (req, res) => {
  try {
    const updatedShift = await Shift.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedShift) {
      return res.status(404).json({
        success: false,
        message: "Shift not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Shift updated successfully",
      data: updatedShift,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating shift",
      error: error.message,
    });
  }
};

/* =========================
   DELETE SHIFT
========================= */
export const deleteShift = async (req, res) => {
  try {
    const deletedShift = await Shift.findByIdAndDelete(
      req.params.id
    );

    if (!deletedShift) {
      return res.status(404).json({
        success: false,
        message: "Shift not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Shift deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting shift",
      error: error.message,
    });
  }
};
