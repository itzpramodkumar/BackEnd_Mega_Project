import FuelPurchase from "../../models/FuelPurchase.js";

/**
 * @desc   Create Fuel Purchase
 * @route  POST /api/fuel-purchases
 * @access Private
 */
export const createFuelPurchase = async (req, res) => {
  try {
    const {
      fuelType,
      supplier,
      quantity,
      totalAmount,
      invoiceFile,
      note,
    } = req.body;

    // validation
    if (!fuelType || !supplier || quantity === undefined || totalAmount === undefined) {
      return res.status(400).json({
        success: false,
        message: "Fuel type, supplier, quantity and total amount are required",
      });
    }

    const purchase = await FuelPurchase.create({
      fuelType,
      supplier,
      quantity,
      totalAmount,
      invoiceFile,
      note,
    });

    return res.status(201).json({
      success: true,
      message: "Fuel purchase added successfully",
      data: purchase,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to add fuel purchase",
    });
  }
};

/**
 * @desc   Get All Fuel Purchases
 * @route  GET /api/fuel-purchases
 * @access Private
 */
export const getFuelPurchases = async (req, res) => {
  try {
    const purchases = await FuelPurchase.find()
      .populate("supplier", "name phone")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: purchases,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch fuel purchases",
    });
  }
};

/**
 * @desc   Get Fuel Purchases by Fuel Type
 * @route  GET /api/fuel-purchases/fuel/:fuelType
 * @access Private
 */
export const getFuelPurchasesByFuelType = async (req, res) => {
  try {
    const { fuelType } = req.params;

    const purchases = await FuelPurchase.find({ fuelType })
      .populate("supplier", "name phone")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: purchases,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch fuel purchases",
    });
  }
};

/**
 * @desc   Delete Fuel Purchase
 * @route  DELETE /api/fuel-purchases/:id
 * @access Private
 */
export const deleteFuelPurchase = async (req, res) => {
  try {
    const { id } = req.params;

    const purchase = await FuelPurchase.findByIdAndDelete(id);

    if (!purchase) {
      return res.status(404).json({
        success: false,
        message: "Fuel purchase not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Fuel purchase deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete fuel purchase",
    });
  }
};
 