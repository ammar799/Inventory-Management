// this model gives the deatils of the items which customer has selected to purchase
const mongoose = require("mongoose");
const orderItemSchema = new mongoose.Schema(
    {
        products: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true
        },
        variantSku: {
            type: String,
        },
        quantity: {
            type: Number,
            required: true,
            min: 1
        },
        unitPrice: {
            type: Number,
            required: true,
        },
        taxAmont: {
            type: Number,
            default: 0
        },
        discountAmount: {
            type: Number,
            default: 0
        },
        totalPrice: {
            type: Number,
            required: true,
        },
    },
    {
        timestamps: true
    }
);
const OrderItem = mongoose.model("OrderItem", orderItemSchema);
module.exports = OrderItem;