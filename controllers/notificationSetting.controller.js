import NotificationSetting from "../../models/NotificationSetting.js";

/**
 * @desc   Create or Update Notification Settings (Single Document)
 * @route  POST /api/notification-setting
 * @access Private
 */
export const saveNotificationSetting = async (req, res) => {
  try {
    const {
      lowFuelStock,
      lowFuelLimit,
      highExpenseAlert,
      expenseLimit,
      dailySummary,
      weeklySummary,
      email,
      sms,
      whatsapp,
    } = req.body;

    // single document logic
    let setting = await NotificationSetting.findOne();

    if (setting) {
      setting = await NotificationSetting.findOneAndUpdate(
        {},
        {
          lowFuelStock,
          lowFuelLimit,
          highExpenseAlert,
          expenseLimit,
          dailySummary,
          weeklySummary,
          email,
          sms,
          whatsapp,
        },
        { new: true }
      );
    } else {
      setting = await NotificationSetting.create({
        lowFuelStock,
        lowFuelLimit,
        highExpenseAlert,
        expenseLimit,
        dailySummary,
        weeklySummary,
        email,
        sms,
        whatsapp,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Notification settings saved successfully",
      data: setting,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to save notification settings",
    });
  }
};

/**
 * @desc   Get Notification Settings
 * @route  GET /api/notification-setting
 * @access Private
 */
export const getNotificationSetting = async (req, res) => {
  try {
    const setting = await NotificationSetting.findOne();

    if (!setting) {
      return res.status(404).json({
        success: false,
        message: "Notification settings not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: setting,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch notification settings",
    });
  }
};
