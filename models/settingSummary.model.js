import mongoose from "mongoose";

const settingsSummarySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true, // e.g. "Business Settings"
    },

    status: {
      type: String,
      required: true, // e.g. "Configured", "GST Enabled (18%)"
    },

    key: {
      type: String,
      required: true,
      unique: true, // business, fuel, billing, payment etc
    },
  },
  {
    timestamps: true,
  }
);

const SettingsSummary = mongoose.model(
  "SettingsSummary",
  settingsSummarySchema
);

export default SettingsSummary;
