const mongoose = require('mongoose');
const Order = require("../models/order");
const Inventory = require("../models/Inventory");
const User = require("../models/user");

const getDashboardSummary = async (req, res) => {
  try {
    // Total Sales
    const salesResult = await Order.aggregate([
      {
        $group: {
          _id: null,
          totalSales: { $sum: "$totalAmount" },
        },
      },
    ]);

    const totalSales =
      salesResult.length > 0 ? salesResult[0].totalSales : 0;

    // Total Orders
    const totalOrders = await Order.countDocuments();

    // Low Stock Products
    const lowStockCount = await Inventory.countDocuments({
      $expr: {
        $lte: ["$stock", "$reorderLevel"],
      },
    });

    // Active Cashiers
    const activeCashiers = await User.countDocuments({
      role: "cashier",
    });

    res.status(200).json({
      totalSales,
      totalOrders,
      lowStockCount,
      activeCashiers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardSummary,
};