const mongoose = require('mongoose');
const storeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    address: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    manager: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    isActive: {
        type: Boolean,
        default: true
    }
},
{
    timestamps: true
}
);
const Store = mongoose.models.Store || mongoose.model("Store", storeSchema);
module.exports = Store;
