import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
    },

    mode: {
      type: String,
      required: true,
      enum: ["cash", "online", "credit"],
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    fuelType: {
      type: String,
      required: true,
      enum: ["petrol", "diesel", "lpg", "cng"],
    },

    status: {
      type: String,
      enum: ["paid", "pending"],
      default: "paid",
    },

    txnId: {
      type: String,
      trim: true,
    },

    customer: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Payment = mongoose.model("Payment", paymentSchema);
export default Payment;
