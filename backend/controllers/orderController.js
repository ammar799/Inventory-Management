const mongoose = require("mongoose");
const {logTransaction} = require("../logs/utils/logger");
const Product = require("../models/product");
const Order = require("../models/order");
const InventoryLedger = require("../models/inventoryLedger");

logTransaction("Order Created successfully");


const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("customer")
      .sort({ createdAt: -1 });

    const formattedOrders = orders.map((order) => ({
      id: order._id,
      orderNo: order.orderNumber,
      customer: order.customer?.name || "Walk-in Customer",
      paymentMethod: order.paymentMethod,
      total: order.totalAmount,
      status: order.paymentStatus,
      createdAt: order.createdAt,
    }));

    return res.status(200).json(formattedOrders);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const createOrder = async (req, res) => {
  const session = await mongoose.startSession();

  session.startTransaction();

  try {
    const { productId, quantity } = req.body;

    // Find Product
    const product = await Product.findById(productId).session(
      session
    );

    // Product not found
    if (!product) {
      await session.abortTransaction();
      session.endSession();

      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    /*
      STEP 11
      Validate stock before decreasing
    */

    if (product.stock < quantity) {
      await session.abortTransaction();
      session.endSession();

      return res.status(400).json({
        success: false,
        message: "Insufficient stock",
      });
    }

    const previousStock = product.stock;

    // Decrease stock
    product.stock = product.stock - quantity;

    await product.save({ session });

    /*
      Create Order
    */

    const order = await Order.create(
      [
        {
          product: product._id,
          quantity,
        },
      ],
      { session }
    );

    /*
      STEP 12
      Create Inventory Ledger Entry
    */

    await InventoryLedger.create(
      [
        {
          product: product._id,

          action: "SALE",

          quantity: quantity,

          previousStock: previousStock,

          newStock: product.stock,
        },
      ],
      { session }
    );

    await session.commitTransaction();

    session.endSession();

    return res.status(201).json({
      success: true,
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    await session.abortTransaction();
    console.error("Error creating order:", error);

    session.endSession();

    return res.status(500).json({
      success: false,
      message: error.message,
      error,
    });
  }
};

module.exports = {
  createOrder,getAllOrders
};