import mongoose from "mongoose";

const paymentSettingSchema = new mongoose.Schema(
  {
    /* =====================
       PAYMENT MODES
    ====================== */
    cash: {
      type: Boolean,
      default: true,
    },

    upi: {
      type: Boolean,
      default: true,
    },

    card: {
      type: Boolean,
      default: false,
    },

    credit: {
      type: Boolean,
      default: true,
    },

    /* =====================
       DEFAULT MODE
    ====================== */
    defaultMode: {
      type: String,
      required: true,
      enum: ["cash", "upi", "card", "credit"],
    },

    /* =====================
       ONLINE GATEWAY
    ====================== */
    onlineGateway: {
      type: String,
      default: "razorpay",
      enum: ["razorpay", "phonepe", "paytm", "none"],
    },

    /* =====================
       SETTLEMENT
    ====================== */
    autoSettlement: {
      type: Boolean,
      default: true,
    },

    settlementTime: {
      type: String, // "23:30"
    },
  },
  {
    timestamps: true,
  }
);

const PaymentSetting = mongoose.model(
  "PaymentSetting",
  paymentSettingSchema
);

export default PaymentSetting;
