import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Employee name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
    },

    role: {
      type: String,
      required: [true, "Role is required"],
      enum: {
        values: ["Manager", "Operator", "Accountant"],
        message: "Role must be Manager, Operator, or Accountant",
      },
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      unique: true,
      trim: true,
      match: [/^[6-9]\d{9}$/, "Please enter a valid Indian phone number"],
    },

    salary: {
      type: Number,
      default: 0,
      min: [0, "Salary cannot be negative"],
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

// 🔹 Index (fast search + unique phone)
employeeSchema.index({ phone: 1 }, { unique: true });

// 🔹 Model creation
const Employee =
  mongoose.models.Employee ||
  mongoose.model("Employee", employeeSchema);

export default Employee;
