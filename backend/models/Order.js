const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  products: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    quantity: { type: Number, default: 1 },
  }],
  totalAmount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  paymentMethod: { type: String },
  paymentStatus: { type: String, default: 'pending' },
  license: { type: mongoose.Schema.Types.ObjectId, ref: 'License' },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);