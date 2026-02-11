import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
    },

    type: {
      type: String,
      required: true,
      enum: [
        "Salary",
        "Electricity",
        "Maintenance",
        "Transport",
        "Miscellaneous",
      ],
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    note: {
      type: String,
      trim: true,
    },

    fuelType: {
      type: String,
      required: true,
      enum: ["petrol", "diesel", "lpg", "cng"],
    },
  },
  {
    timestamps: true,
  }
);

const Expense = mongoose.model("Expense", expenseSchema);
export default Expense;
