import mongoose from "mongoose";

const businessSettingSchema = new mongoose.Schema(
  {
    pumpName: {
      type: String,
      required: true,
      trim: true,
    },

    ownerName: {
      type: String,
      trim: true,
    },
    gstin: {
      type: String,
      trim: true,
      uppercase: true,
    },

    licenseNo: {
      type: String,
      trim: true,
    },
    address: {
      type: String,
      trim: true,
    },
  contact: {
      type: String,
      trim: true,
    },
  openTime: {
      type: String, // "06:00"
      required: true,
    },
 closeTime: {
      type: String, // "23:00"
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const BusinessSetting = mongoose.model(
  "BusinessSetting",
  businessSettingSchema
);

export default BusinessSetting;
