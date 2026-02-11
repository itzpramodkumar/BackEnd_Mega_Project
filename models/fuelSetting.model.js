import mongoose from "mongoose";

const fuelSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      enum: ["petrol", "diesel", "cng", "lpg"],
    },

    name: {
      type: String,
      required: true,
    },

    enabled: {
      type: Boolean,
      default: true,
    },

    rate: {
      type: Number,
      required: true,
      min: 0,
    },

    unit: {
      type: String,
      required: true,
      enum: ["Litre", "Kg"],
    },

    minStock: {
      type: Number,
      default: 0,
      min: 0,
    },

    margin: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { _id: false } // ⚠️ fuel ke liye alag _id nahi chahiye
);

const fuelSettingSchema = new mongoose.Schema(
  {
    fuels: {
      type: [fuelSchema],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const FuelSetting = mongoose.model(
  "FuelSetting",
  fuelSettingSchema
);

export default FuelSetting;
