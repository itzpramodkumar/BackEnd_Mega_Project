import mongoose from "mongoose";

const systemSettingSchema = new mongoose.Schema(
  {
    /* =========================
       APPEARANCE
    ========================== */
    theme: {
      type: String,
      enum: ["dark", "light"],
      default: "dark",
    },

    /* =========================
       LOCALIZATION
    ========================== */
    language: {
      type: String,
      enum: ["en", "hi"],
      default: "en",
    },

    dateFormat: {
      type: String,
      enum: ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"],
      default: "DD/MM/YYYY",
    },

    timeZone: {
      type: String,
      default: "Asia/Kolkata",
    },

    currency: {
      type: String,
      enum: ["INR", "USD"],
      default: "INR",
    },

    /* =========================
       BACKUP SETTINGS
    ========================== */
    autoBackup: {
      type: Boolean,
      default: true,
    },

    backupFrequency: {
      type: String,
      enum: ["daily", "weekly"],
      default: "daily",
    },

    /* =========================
       MAINTENANCE
    ========================== */
    maintenanceMode: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const SystemSetting = mongoose.model(
  "SystemSetting",
  systemSettingSchema
);

export default SystemSetting;
