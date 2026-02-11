import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNumber: {
      type: String,
      required: true,
      unique: true,
    },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
    },

    fuelType: {
      type: String,
      required: true,
      enum: ["petrol", "diesel", "lpg", "cng"],
    },

    quantity: {
      type: Number,
      required: true,
      min: 0.01,
    },

    rate: {
      type: Number,
      required: true,
      min: 0,
    },

    subTotal: {
      type: Number,
      required: true,
      min: 0,
    },

    gstEnabled: {
      type: Boolean,
      default: true,
    },

    gstRate: {
      type: Number,
      default: 18,
    },

    gstAmount: {
      type: Number,
      default: 0,
    },

    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Invoice = mongoose.model("Invoice", invoiceSchema);
export default Invoice;
