 import BusinessSetting from "../models/businessSetting.model.js";

/**
 * @desc   Create or Update Business Settings (Single Document)
 * @route  POST /api/business-setting
 * @access Private
 */
export const saveBusinessSetting = async (req, res) => {
  try {
    const {
      pumpName,
      ownerName,
      gstin,
      licenseNo,
      address,
      contact,
      openTime,
      closeTime,
    } = req.body;

    // required fields validation
    if (!pumpName || !openTime || !closeTime) {
      return res.status(400).json({
        success: false,
        message: "Pump name, open time and close time are required",
      });
    }

    // check if setting already exists
    let setting = await BusinessSetting.findOne();

    if (setting) {
      // update existing
      setting = await BusinessSetting.findOneAndUpdate(
        {},
        {
          pumpName,
          ownerName,
          gstin,
          licenseNo,
          address,
          contact,
          openTime,
          closeTime,
        },
        { new: true }
      );
    } else {
      // create new
      setting = await BusinessSetting.create({
        pumpName,
        ownerName,
        gstin,
        licenseNo,
        address,
        contact,
        openTime,
        closeTime,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Business settings saved successfully",
      data: setting,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to save business settings",
    });
  }
};

/**
 * @desc   Get Business Settings
 * @route  GET /api/business-setting
 * @access Private
 */
export const getBusinessSetting = async (req, res) => {
  try {
    const setting = await BusinessSetting.findOne();

    if (!setting) {
      return res.status(404).json({
        success: false,
        message: "Business settings not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: setting,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch business settings",
    });
  }
};
