import Payment from "../../models/Payment.js";

/**
 * @desc   Create Payment
 * @route  POST /api/payments
 * @access Private
 */
export const createPayment = async (req, res) => {
  try {
    const {
      date,
      mode,
      amount,
      fuelType,
      status,
      txnId,
      customer,
    } = req.body;

    // validation
    if (!date || !mode || amount === undefined || !fuelType) {
      return res.status(400).json({
        success: false,
        message: "Date, mode, amount and fuel type are required",
      });
    }

    const payment = await Payment.create({
      date,
      mode,
      amount,
      fuelType,
      status,
      txnId,
      customer,
    });

    return res.status(201).json({
      success: true,
      message: "Payment recorded successfully",
      data: payment,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to record payment",
    });
  }
};

/**
 * @desc   Get All Payments
 * @route  GET /api/payments
 * @access Private
 */
export const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find().sort({ date: -1 });

    return res.status(200).json({
      success: true,
      data: payments,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch payments",
    });
  }
};

/**
 * @desc   Get Payments by Fuel Type
 * @route  GET /api/payments/fuel/:fuelType
 * @access Private
 */
export const getPaymentsByFuelType = async (req, res) => {
  try {
    const { fuelType } = req.params;

    const payments = await Payment.find({ fuelType }).sort({
      date: -1,
    });

    return res.status(200).json({
      success: true,
      data: payments,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch payments",
    });
  }
};

/**
 * @desc   Update Payment Status
 * @route  PATCH /api/payments/:id/status
 * @access Private
 */
export const updatePaymentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !["paid", "pending"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Valid status is required",
      });
    }

    const payment = await Payment.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Payment status updated",
      data: payment,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update payment status",
    });
  }
};
