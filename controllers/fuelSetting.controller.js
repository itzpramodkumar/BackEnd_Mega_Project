import FuelSetting from "../../models/FuelSetting.js";

/**
 * @desc   Create or Update Fuel Settings (Single Document)
 * @route  POST /api/fuel-setting
 * @access Private
 */
export const saveFuelSetting = async (req, res) => {
  try {
    const { fuels } = req.body;

    // validation
    if (!Array.isArray(fuels) || fuels.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Fuel settings are required",
      });
    }

    // basic validation per fuel
    for (const fuel of fuels) {
      const { key, name, rate, unit } = fuel;
      if (!key || !name || rate === undefined || !unit) {
        return res.status(400).json({
          success: false,
          message: "Each fuel must have key, name, rate and unit",
        });
      }
    }

    // single document logic
    let setting = await FuelSetting.findOne();

    if (setting) {
      setting = await FuelSetting.findOneAndUpdate(
        {},
        { fuels },
        { new: true }
      );
    } else {
      setting = await FuelSetting.create({ fuels });
    }

    return res.status(200).json({
      success: true,
      message: "Fuel settings saved successfully",
      data: setting,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to save fuel settings",
    });
  }
};

/**
 * @desc   Get Fuel Settings
 * @route  GET /api/fuel-setting
 * @access Private
 */
export const getFuelSetting = async (req, res) => {
  try {
    const setting = await FuelSetting.findOne();

    if (!setting) {
      return res.status(404).json({
        success: false,
        message: "Fuel settings not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: setting,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch fuel settings",
    });
  }
};
