// this moels is for order which is placed by customer and it will have reference to customer and product
const mongoose = require("mongoose");
const orderItemSchema = require("./orderItems");

const orderSchema = new mongoose.Schema(
    {
        orderNumber : {
            type: String,
            required: true,
            unique: true,
            index: true
        },
        customer: {
            type: mongoose.Schema.Types.ObjectId,  
            ref: 'Customer',
            required: false
        },
        cashier: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"User",
            required: false
        },
        store: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"Store",
            required: false
        },
        items: [orderItemSchema],
        subtotal:{
            type: Number,
            required: true
        },
        taxAmount: {
            type: Number,
            default: 0
        },
        discountAmount: {
            type: Number,
            default: 0
        },
        totalAmount: {
            type: Number,
            required: true
        },
        paymentMethod: {
            type: String,
            enum: ['cash', 'card', 'upi'],
            required: true
        },
        paymentStatus: {
            type: String,
            enum: ['pending', 'completed', 'failed', 'refunded'],
            required: true
        },

    },
    {
        timestamps: true
    }
);
const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);
module.exports = Order;