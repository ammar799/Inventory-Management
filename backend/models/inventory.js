const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    store: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Store',
        required: false
    },
    stock: {
        type: Number,
        default: 0
    },
    reservedQuantity: {
        type: Number,
        default: 0
    },
    reorderLevel: {
        type: Number,
        default: 10
    },
},
{    timestamps: true
});
inventorySchema.index({ product: 1, store: 1 }, { unique: true });
const Inventory =
  mongoose.models.Inventory ||
  mongoose.model("Inventory", inventorySchema);

module.exports = Inventory;