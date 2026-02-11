import mongoose from "mongoose";

const shiftSettingSchema = new mongoose.Schema(
  {
    /* =====================
       MORNING SHIFT
    ====================== */
    morningStart: {
      type: String, // "06:00"
      required: true,
      default: "06:00",
    },
    morningEnd: {
      type: String,
      required: true,
      default: "14:00",
    },

    /* =====================
       EVENING SHIFT
    ====================== */
    eveningStart: {
      type: String,
      required: true,
      default: "14:00",
    },
    eveningEnd: {
      type: String,
      required: true,
      default: "22:00",
    },

    /* =====================
       NIGHT SHIFT (OPTIONAL)
    ====================== */
    nightEnabled: {
      type: Boolean,
      default: false,
    },
    nightStart: {
      type: String,
      default: "22:00",
    },
    nightEnd: {
      type: String,
      default: "06:00",
    },

    /* =====================
       CASH & HANDOVER RULES
    ====================== */
    cashLimit: {
      type: Number,
      default: 50000,
      min: 0,
    },

    mandatoryHandover: {
      type: Boolean,
      default: true,
    },

    autoEndShiftReport: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const ShiftSetting = mongoose.model(
  "ShiftSetting",
  shiftSettingSchema
);

export default ShiftSetting;
