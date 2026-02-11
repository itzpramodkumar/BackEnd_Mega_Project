import Customer from "../models/customer.profile.model.js";

/**
 * @desc   Create Customer
 * @route  POST /api/customers
 * @access Private
 */
export const createCustomer = async (req, res) => {
  try {
    const { name, phone, creditLimit } = req.body;

    // validation
    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name and phone are required",
      });
    }

    // check duplicate
    const exists = await Customer.findOne({ phone });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: "Customer already exists",
      });
    }

    const customer = await Customer.create({
      name,
      phone,
      creditLimit: creditLimit || 0,
      ledger: [],
      isActive: true,
    });

    return res.status(201).json({
      success: true,
      message: "Customer created successfully",
      data: customer,
    });
  } catch (error) {
    console.error("CREATE CUSTOMER ERROR 👉", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create customer",
    });
  }
};

/**
 * @desc   Get All Customers
 * @route  GET /api/customers
 * @access Private
 */
export const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: customers,
    });
  } catch (error) {
    console.error("GET CUSTOMERS ERROR 👉", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch customers",
    });
  }
};

/**
 * @desc   Add Ledger Entry (Credit / Debit)
 * @route  POST /api/customers/:id/ledger
 * @access Private
 */
export const addLedgerEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const { type, amount, date } = req.body;

    if (!type || !amount) {
      return res.status(400).json({
        success: false,
        message: "Type and amount are required",
      });
    }

    if (!["credit", "debit"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ledger type",
      });
    }

    if (amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Amount must be greater than 0",
      });
    }

    const customer = await Customer.findById(id);
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    if (!customer.ledger) {
      customer.ledger = [];
    }

    customer.ledger.push({
      type,
      amount,
      date: date || new Date(),
    });

    await customer.save();

    return res.status(200).json({
      success: true,
      message: "Ledger entry added successfully",
      data: customer,
    });
  } catch (error) {
    console.error("LEDGER ERROR 👉", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc   Activate / Deactivate Customer
 * @route  PATCH /api/customers/:id/status
 * @access Private
 */
export const toggleCustomerStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await Customer.findById(id);
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    customer.isActive = !customer.isActive;
    await customer.save();

    return res.status(200).json({
      success: true,
      message: "Customer status updated",
      data: customer,
    });
  } catch (error) {
    console.error("TOGGLE STATUS ERROR 👉", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
