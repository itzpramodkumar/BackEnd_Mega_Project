import Employee from "../../petrol-pump-backEnd/models/employee.profile.model.js";

/**
 * @desc   Create Employee
 * @route  POST /api/employees
 * @access Private
 */
export const createEmployee = async (req, res) => {
  try {
    const { name, role, phone, salary } = req.body;

    // validation
    if (!name || !role || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name, role and phone are required",
      });
    }

    const exists = await Employee.findOne({ phone });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: "Employee already exists",
      });
    }

    const employee = await Employee.create({
      name,
      role,
      phone,
      salary,
    });

    return res.status(201).json({
      success: true,
      message: "Employee created successfully",
      data: employee,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create employee",
    });
  }
};

/**
 * @desc   Get All Employees
 * @route  GET /api/employees
 * @access Private
 */
export const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find();

    return res.status(200).json({
      success: true,
      data: employees,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch employees",
    });
  }
};

/**
 * @desc   Update Employee
 * @route  PUT /api/employees/:id
 * @access Private
 */
export const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, role, phone, salary, status } = req.body;

    const employee = await Employee.findByIdAndUpdate(
      id,
      { name, role, phone, salary, status },
      { new: true }
    );

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      data: employee,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update employee",
    });
  }
};

/**
 * @desc   Activate / Deactivate Employee
 * @route  PATCH /api/employees/:id/status
 * @access Private
 */
export const toggleEmployeeStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    employee.status =
      employee.status === "Active" ? "Inactive" : "Active";

    await employee.save();

    return res.status(200).json({
      success: true,
      message: "Employee status updated",
      data: employee,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update employee status",
    });
  }
};
