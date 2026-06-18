const mongoose = require("mongoose");

const Inventory = require("../models/Inventory");
const Order = require("../models/Order");
const InventoryLedger = require("../models/InventoryLedger");
const Payment = require("../models/Payment");
const { logStockUpdate } = require("../logs/utils/logger");

// logStockUpdate(
//   `Stock updated for product ${product._id}`
// );

const createOrder = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const { customerName, items, paymentMethod, paidAmount } = req.body;

    if (!items || items.length === 0) {
      throw new Error("Order items are required");
    }

    let totalAmount = 0;

    for (const item of items) {
      const inventory = await Inventory.findOne({ product: item.product })
        .populate("product")
        .session(session);

      if (!inventory) {
        throw new Error("Inventory item not found");
      }

      // STOCK VALIDATION
      if (inventory.stock < item.quantity) {
        throw new Error(`Insufficient stock for ${inventory.product.name}`);
      }
      console.log("Product:", inventory.product.name);
      console.log("Base Price:", inventory.product.basePrice);
      console.log("Quantity:", item.quantity);

      totalAmount += inventory.product.basePrice * item.quantity;
    }

    const order = await Order.create(
      [
        {
          customerName,
          items,
          totalAmount,
          status: "Completed",
        },
      ],
      { session },
    );

    for (const item of items) {
      const inventory = await Inventory.findOne({
        product: item.product,
      }).session(session);

      // DECREASE STOCK
      inventory.stock -= item.quantity;

      await inventory.save({ session });
      logStockUpdate(`Stock updated for inventory item ${inventory._id}`);

      // CREATE INVENTORY LEDGER ENTRY
      await InventoryLedger.create(
        [
          {
            product: inventory._id,
            action: "SALE",
            quantity: item.quantity,
            stockAfter: inventory.stock,
            referenceId: order[0]._id,
            note: "Stock deducted after order",
          },
        ],
        { session },
      );
    }

    await Payment.create(
      [
        {
          order: order[0]._id,
          amount: paidAmount,
          paymentMethod,
          paymentStatus: "PAID",
        },
      ],
      { session },
    );

    await session.commitTransaction();

    session.endSession();

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order: order[0],
    });
  } catch (error) {
    await session.abortTransaction();

    session.endSession();

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAlerts = async (req, res) => {
  try {
    const alerts = await Inventory.find({
      $expr: {
        $lte: ["$stock", "$reorderLevel"],
      },
    }).populate("product");

    const formatted = alerts.map((item) => ({
      id: item._id,
      name: item.product?.name,
      stock: item.stock,
      reorderPoint: item.reorderLevel,
    }));

    res.status(200).json(formatted);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getAlerts,
};
