const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  genre: { type: String },
  tempo: { type: Number },
  style: { type: String },
  tags: [String],
  image: { type: String }, // URL to image
  audioPreview: { type: String }, // URL to preview
  file: { type: String }, // URL to download file
  licenseType: { type: String, enum: ['Standard', 'Exclusive'] },
});

module.exports = mongoose.model('Product', productSchema);