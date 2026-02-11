import mongoose from "mongoose";

const notificationSettingSchema = new mongoose.Schema(
  {
    /* =====================
       FUEL STOCK ALERTS
    ====================== */
    lowFuelStock: {
      type: Boolean,
      default: true,
    },

    lowFuelLimit: {
      type: Number,
      default: 500,
      min: 0,
    },

    /* =====================
       EXPENSE ALERTS
    ====================== */
    highExpenseAlert: {
      type: Boolean,
      default: true,
    },

    expenseLimit: {
      type: Number,
      default: 20000,
      min: 0,
    },

    /* =====================
       SUMMARY REPORTS
    ====================== */
    dailySummary: {
      type: Boolean,
      default: true,
    },

    weeklySummary: {
      type: Boolean,
      default: false,
    },

    /* =====================
       NOTIFICATION CHANNELS
    ====================== */
    email: {
      type: Boolean,
      default: true,
    },

    sms: {
      type: Boolean,
      default: false,
    },

    whatsapp: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const NotificationSetting = mongoose.model(
  "NotificationSetting",
  notificationSettingSchema
);

export default NotificationSetting;
