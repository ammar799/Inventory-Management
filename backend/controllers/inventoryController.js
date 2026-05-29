const mongoose = require("mongoose");

const Product = require("../models/Product");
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
      const product = await Product.findById(item.product).session(session);

      if (!product) {
        throw new Error("Product not found");
      }

      // STOCK VALIDATION
      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for ${product.name}`);
      }

      totalAmount += product.price * item.quantity;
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
      const product = await Product.findById(item.product).session(session);

      // DECREASE STOCK
      product.stock -= item.quantity;

      await product.save({ session });
      logStockUpdate(`Stock updated for product ${product._id}`);

      // CREATE INVENTORY LEDGER ENTRY
      await InventoryLedger.create(
        [
          {
            product: product._id,
            action: "SALE",
            quantity: item.quantity,
            stockAfter: product.stock,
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

module.exports = {
  createOrder,
};
