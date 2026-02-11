// import BillingSetting from "../../models/BillingSetting.js";
import BillingSetting from "../models/billingSetting.model.js";

/**
 * @desc   Create or Update Billing Settings (Only One Document)
 * @route  POST /api/billing-setting
 * @access Private
 */
export const saveBillingSetting = async (req, res) => {
  try {
    const {
      gstEnabled,
      gstRate,
      invoicePrefix,
      startInvoiceNumber,
      creditBillingAllowed,
      creditDays,
      roundOff,
      footerNote,
    } = req.body;

    // required fields validation
    if (!invoicePrefix || !startInvoiceNumber) {
      return res.status(400).json({
        success: false,
        message: "Invoice prefix and start invoice number are required",
      });
    }

    // check if setting already exists
    let setting = await BillingSetting.findOne();

    if (setting) {
      // update existing setting
      setting = await BillingSetting.findOneAndUpdate(
        {},
        {
          gstEnabled,
          gstRate,
          invoicePrefix,
          startInvoiceNumber,
          creditBillingAllowed,
          creditDays,
          roundOff,
          footerNote,
        },
        { new: true }
      );
    } else {
      // create new setting
      setting = await BillingSetting.create({
        gstEnabled,
        gstRate,
        invoicePrefix,
        startInvoiceNumber,
        creditBillingAllowed,
        creditDays,
        roundOff,
        footerNote,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Billing settings saved successfully",
      data: setting,
    });
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      success: false,
      message: "Failed to save billing settings",
    });
  }
};

/**
 * @desc   Get Billing Settings
 * @route  GET /api/billing-setting
 * @access Private
 */
export const getBillingSetting = async (req, res) => {
  try {
    const setting = await BillingSetting.findOne();

    if (!setting) {
      return res.status(404).json({
        success: false,
        message: "Billing settings not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: setting,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch billing settings",
    });
  }
};
