import mongoose from "mongoose";

const securitySettingSchema = new mongoose.Schema(
  {
    /* =========================
       AUTHENTICATION
    ========================== */
    twoFactorAuth: {
      type: Boolean,
      default: false,
    },

    strongPassword: {
      type: Boolean,
      default: true,
    },

    /* =========================
       SESSION CONTROL
    ========================== */
    autoLogout: {
      type: Boolean,
      default: true,
    },

    autoLogoutTime: {
      type: Number, // minutes
      default: 30,
      min: 1,
    },

    /* =========================
       LOGIN RULES
    ========================== */
    maxLoginAttempts: {
      type: Number,
      default: 5,
      min: 1,
    },

    passwordExpiry: {
      type: Number, // days
      default: 90,
      min: 1,
    },

    /* =========================
       AUDIT & MONITORING
    ========================== */
    auditLogging: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const SecuritySetting = mongoose.model(
  "SecuritySetting",
  securitySettingSchema
);

export default SecuritySetting;
