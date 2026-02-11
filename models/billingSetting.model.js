import mongoose from "mongoose";

const billingSettingSchema = new mongoose.Schema(
  {
    /* =====================
       GST SETTINGS
    ====================== */
    gstEnabled: {
      type: Boolean,
      default: true,
    },

    gstRate: {
      type: Number,
      default: 18,
      min: 0,
    },

    /* =====================
       INVOICE SETTINGS
    ====================== */
    invoicePrefix: {
      type: String,
      required: true,
      trim: true,
    },

    startInvoiceNumber: {
      type: Number,
      required: true,
      min: 1,
    },

    /* =====================
       CREDIT BILLING
    ====================== */
    creditBillingAllowed: {
      type: Boolean,
      default: true,
    },

    creditDays: {
      type: Number,
      default: 0,
      min: 0,
    },

    /* =====================
       ROUND OFF
    ====================== */
    roundOff: {
      type: Boolean,
      default: true,
    },

    /* =====================
       INVOICE FOOTER
    ====================== */
    footerNote: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const BillingSetting = mongoose.model(
  "BillingSetting",
  billingSettingSchema
);

export default BillingSetting;
