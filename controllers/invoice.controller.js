import Invoice from "../../models/Invoice.js";

/**
 * @desc   Create Invoice
 * @route  POST /api/invoices
 * @access Private
 */
export const createInvoice = async (req, res) => {
  try {
    const {
      invoiceNumber,
      customer,
      fuelType,
      quantity,
      rate,
      gstEnabled,
      gstRate,
    } = req.body;

    // basic validation
    if (!invoiceNumber || !fuelType || !quantity || rate === undefined) {
      return res.status(400).json({
        success: false,
        message: "Invoice number, fuel type, quantity and rate are required",
      });
    }

    // check duplicate invoice number
    const exists = await Invoice.findOne({ invoiceNumber });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: "Invoice number already exists",
      });
    }

    // calculations
    const subTotal = quantity * rate;

    let gstAmount = 0;
    let finalGstRate = gstRate ?? 18;

    if (gstEnabled) {
      gstAmount = (subTotal * finalGstRate) / 100;
    }

    const totalAmount = subTotal + gstAmount;

    const invoice = await Invoice.create({
      invoiceNumber,
      customer,
      fuelType,
      quantity,
      rate,
      subTotal,
      gstEnabled,
      gstRate: finalGstRate,
      gstAmount,
      totalAmount,
    });

    return res.status(201).json({
      success: true,
      message: "Invoice created successfully",
      data: invoice,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create invoice",
    });
  }
};

/**
 * @desc   Get All Invoices
 * @route  GET /api/invoices
 * @access Private
 */
export const getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find()
      .populate("customer", "name phone")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: invoices,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch invoices",
    });
  }
};

/**
 * @desc   Get Invoice By ID
 * @route  GET /api/invoices/:id
 * @access Private
 */
export const getInvoiceById = async (req, res) => {
  try {
    const { id } = req.params;

    const invoice = await Invoice.findById(id).populate(
      "customer",
      "name phone"
    );

    if (!invoice) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: invoice,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch invoice",
    });
  }
};
