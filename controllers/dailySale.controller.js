import DailySale from "../models/sales.daily.model.js";

/* =========================
   CREATE DAILY SALE
========================= */
export const createDailySale = async (req, res) => {
  try {
    const {
      fuelType,
      quantity,
      rate,
      paymentMode,
      customer,
      note,
    } = req.body;

    // calculate total amount
    const totalAmount = quantity * rate;

    const sale = await DailySale.create({
      fuelType,
      quantity,
      rate,
      totalAmount,
      paymentMode,
      customer,
      note,
    });

    res.status(201).json({
      success: true,
      message: "Daily sale added successfully",
      data: sale,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating daily sale",
      error: error.message,
    });
  }
};

/* =========================
   GET ALL DAILY SALES
========================= */
export const getDailySales = async (req, res) => {
  try {
    const sales = await DailySale.find()
      .populate("customer", "name mobile")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: sales,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching daily sales",
      error: error.message,
    });
  }
};

/* =========================
   GET SINGLE SALE
========================= */
export const getSingleSale = async (req, res) => {
  try {
    const sale = await DailySale.findById(req.params.id).populate(
      "customer",
      "name mobile"
    );

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: "Sale not found",
      });
    }

    res.status(200).json({
      success: true,
      data: sale,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching sale",
      error: error.message,
    });
  }
};

/* =========================
   UPDATE DAILY SALE
========================= */
export const updateDailySale = async (req, res) => {
  try {
    const sale = await DailySale.findById(req.params.id);

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: "Sale not found",
      });
    }

    // recalc total if quantity or rate changes
    if (req.body.quantity || req.body.rate) {
      sale.totalAmount =
        (req.body.quantity || sale.quantity) *
        (req.body.rate || sale.rate);
    }

    Object.assign(sale, req.body);
    await sale.save();

    res.status(200).json({
      success: true,
      message: "Sale updated successfully",
      data: sale,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating sale",
      error: error.message,
    });
  }
};

/* =========================
   DELETE DAILY SALE
========================= */
export const deleteDailySale = async (req, res) => {
  try {
    const sale = await DailySale.findByIdAndDelete(req.params.id);

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: "Sale not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Sale deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting sale",
      error: error.message,
    });
  }
};
