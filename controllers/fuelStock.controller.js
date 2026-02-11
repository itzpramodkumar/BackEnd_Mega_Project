import FuelStock from "../../models/FuelStock.js";

/**
 * @desc   Create or Update Fuel Stock (per fuelType one document)
 * @route  POST /api/fuel-stock
 * @access Private
 */
export const saveFuelStock = async (req, res) => {
  try {
    const {
      fuelType,
      available,
      capacity,
      dailyConsumption,
    } = req.body;

    // validation
    if (!fuelType || available === undefined || capacity === undefined) {
      return res.status(400).json({
        success: false,
        message: "Fuel type, available and capacity are required",
      });
    }

    let stock = await FuelStock.findOne({ fuelType });

    if (stock) {
      // update existing stock
      stock = await FuelStock.findOneAndUpdate(
        { fuelType },
        {
          available,
          capacity,
          dailyConsumption,
          lastUpdateAt: new Date(),
        },
        { new: true }
      );
    } else {
      // create new stock
      stock = await FuelStock.create({
        fuelType,
        available,
        capacity,
        dailyConsumption,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Fuel stock saved successfully",
      data: stock,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to save fuel stock",
    });
  }
};

/**
 * @desc   Get All Fuel Stocks
 * @route  GET /api/fuel-stock
 * @access Private
 */
export const getFuelStocks = async (req, res) => {
  try {
    const stocks = await FuelStock.find();

    return res.status(200).json({
      success: true,
      data: stocks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch fuel stocks",
    });
  }
};

/**
 * @desc   Get Fuel Stock by Fuel Type
 * @route  GET /api/fuel-stock/:fuelType
 * @access Private
 */
export const getFuelStockByType = async (req, res) => {
  try {
    const { fuelType } = req.params;

    const stock = await FuelStock.findOne({ fuelType });

    if (!stock) {
      return res.status(404).json({
        success: false,
        message: "Fuel stock not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: stock,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch fuel stock",
    });
  }
};
