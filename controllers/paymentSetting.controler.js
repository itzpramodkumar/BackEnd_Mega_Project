import PaymentSetting from "../models/paymentSetting.model.js";

/* =========================
   CREATE PAYMENT SETTINGS
   (Only once ideally)
========================= */
export const createPaymentSetting = async (req, res) => {
  try {
    // check already exists
    const exists = await PaymentSetting.findOne();
    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Payment settings already exist",
      });
    }

    const setting = await PaymentSetting.create(req.body);

    res.status(201).json({
      success: true,
      message: "Payment settings created successfully",
      data: setting,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating payment settings",
      error: error.message,
    });
  }
};

/* =========================
   GET PAYMENT SETTINGS
========================= */
export const getPaymentSetting = async (req, res) => {
  try {
    const setting = await PaymentSetting.findOne();

    if (!setting) {
      return res.status(404).json({
        success: false,
        message: "Payment settings not found",
      });
    }

    res.status(200).json({
      success: true,
      data: setting,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching payment settings",
      error: error.message,
    });
  }
};

/* =========================
   UPDATE PAYMENT SETTINGS
========================= */
export const updatePaymentSetting = async (req, res) => {
  try {
    const setting = await PaymentSetting.findOneAndUpdate(
      {},
      req.body,
      { new: true }
    );

    if (!setting) {
      return res.status(404).json({
        success: false,
        message: "Payment settings not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Payment settings updated successfully",
      data: setting,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating payment settings",
      error: error.message,
    });
  }
};
