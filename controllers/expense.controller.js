import Expense from "../../petrol-pump-backEnd/models/expense.model.js";

/**
 * @desc   Create Expense
 * @route  POST /api/expenses
 * @access Private
 */
export const createExpense = async (req, res) => {
  try {
    const { date, type, amount, note, fuelType } = req.body;

    // validation
    if (!date || !type || amount === undefined || !fuelType) {
      return res.status(400).json({
        success: false,
        message: "Date, type, amount and fuel type are required",
      });
    }

    const expense = await Expense.create({
      date,
      type,
      amount,
      note,
      fuelType,
    });

    return res.status(201).json({
      success: true,
      message: "Expense added successfully",
      data: expense,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to add expense",
    });
  }
};

/**
 * @desc   Get All Expenses
 * @route  GET /api/expenses
 * @access Private
 */
export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });

    return res.status(200).json({
      success: true,
      data: expenses,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch expenses",
    });
  }
};

/**
 * @desc   Get Expenses by Date Range
 * @route  GET /api/expenses/filter
 * @access Private
 */
export const getExpensesByDate = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: "Start date and end date are required",
      });
    }

    const expenses = await Expense.find({
      date: {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      },
    }).sort({ date: -1 });

    return res.status(200).json({
      success: true,
      data: expenses,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to filter expenses",
    });
  }
};

/**
 * @desc   Delete Expense
 * @route  DELETE /api/expenses/:id
 * @access Private
 */
export const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    const expense = await Expense.findByIdAndDelete(id);

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Expense deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete expense",
    });
  }
};
