const mongoose = require("mongoose");
const { logTransaction } = require("../logs/utils/logger");
const Product = require("../models/product");
const Order = require("../models/order");
const InventoryLedger = require("../models/inventoryLedger");
const Inventory = require("../models/inventory");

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
    // const { productId, quantity } = req.body;
    const productId = req.body.items?.[0]?.productId;
    const quantity = req.body.items?.[0]?.quantity;


    // Find Product
    const product = await Product.findById(productId).session(session);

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
    const inventory = await Inventory.findOne({
      product: productId,
    }).session(session);

    if (!inventory) {
      await session.abortTransaction();
      session.endSession();

      return res.status(404).json({
        success: false,
        message: "Inventory not found",
      });
    }

    if (inventory.stock < quantity) {
      await session.abortTransaction();
      session.endSession();

      return res.status(400).json({
        success: false,
        message: "Insufficient stock",
      });
    }

    const previousStock = inventory.stock;

    inventory.stock -= quantity;

    await inventory.save({ session });

    const newStock = inventory.stock;

    

    // await product.save({ session });

    /*
      Create Order
    */

    const orderData = {
      orderNumber: `ORD-${Date.now()}`,

      items: [
        {
          products: product._id,
          quantity: quantity,
          unitPrice: req.body.items[0].unitPrice,
          totalPrice: quantity * req.body.items[0].unitPrice,
        },
      ],

      subtotal: req.body.subtotal,
      taxAmount: req.body.tax,
      totalAmount: req.body.total,
      paymentMethod: req.body.paymentMethod,
      paymentStatus: "completed",
    };

    const order = await Order.create([orderData], { session });
    

    
    await InventoryLedger.create(
      [
        {
          product: product._id,

          type: "sales",

          quantityChanged: quantity,

          previousQuantity: previousStock,

          newQuantity: newStock,

          performedBy: req.user._id,

          notes: `Order ${order[0].orderNumber} created`,
        },
      ],
      { session },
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
  createOrder,
  getAllOrders,
};
