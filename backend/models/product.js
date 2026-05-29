const mongoose = require('mongoose');

const variantSchema = new mongoose.Schema({
    color: String,
    size: String,
    sku:{
        type: String,
        required: true,
        unique: true,
    },
    barcode:{
        type: String,
        unique: true,
        sparse: true
    },
    price:{
        type: Number,
        required: true
    },
},
    {_id: false }
);

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        index: true
    },
    description: {
        type: String,
    },
    category: {
        type: String,
        required: true,
        index: true
    },
    brand: {
        type: String,
    },
    basePrice: {
        type: Number,
        required: true
    },
    taxRate: {
        type: Number,
        default: 0
    },
    imageUrl: {
        type: String,
    },
    variants: [variantSchema],
    isActive: {
        type: Boolean,
        default: true
    },
},
{
    timestamps: true
}
);
productSchema.index({ name: "text", category: "text", brand: "text", sku: "text" });
productSchema.index({ createdAt: -1, _id: -1 });
const Product =
  mongoose.models.Product ||
  mongoose.model("Product", productSchema);

module.exports = Product;