const mongoose = require('mongoose');
const ledger = new mongoose.Schema({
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
    type: {
        type: String,
        // enum: ["sales",],
        required: true
    },
    quantityChanged: {
        type: Number,
        required: true
    }, 
    previousQuantity: {
        type: Number,
        required: true
    },
    newQuantity: {
        type: Number,
        required: true
    },
    performedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    notes: {
        type: String,
    },
},
{timestamps: true},
);
const Ledger = mongoose.models.Ledger || mongoose.model("Ledger", ledger);
module.exports = Ledger;