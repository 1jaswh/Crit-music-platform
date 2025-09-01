const mongoose = require('mongoose');

const licenseSchema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
  type: { type: String, required: true },
  terms: { type: String },
  generatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('License', licenseSchema);