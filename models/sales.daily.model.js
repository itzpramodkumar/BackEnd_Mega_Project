import mongoose from "mongoose";

const dailySaleSchema = new mongoose.Schema(
  {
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

    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    paymentMode: {
      type: String,
      required: true,
      enum: ["cash", "online", "credit"],
    },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
    },

    note: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const DailySale = mongoose.model("DailySale", dailySaleSchema);
export default DailySale;
