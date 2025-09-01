const Product = require('../models/Product');
const Order = require('../models/Order');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' }); // For file uploads

// Add product
const addProduct = [upload.single('file'), async (req, res) => {
  const { name, description, price, genre, tempo, style, tags, licenseType } = req.body;
  const image = req.files?.image?.[0]?.path || '';
  const audioPreview = req.files?.audio?.[0]?.path || '';
  const file = req.file.path; // Main file

  const product = await Product.create({ name, description, price, genre, tempo, style, tags, image, audioPreview, file, licenseType });
  res.json(product);
}];

// Edit product
const editProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
};

// Delete product
const deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
};

// Get orders
const getOrders = async (req, res) => {
  const orders = await Order.find({});
  res.json(orders);
};

// Analytics placeholder
const getAnalytics = async (req, res) => {
  const sales = await Order.aggregate([{ $group: { _id: null, total: { $sum: '$totalAmount' } } }]);
  res.json(sales);
};

module.exports = { addProduct, editProduct, deleteProduct, getOrders, getAnalytics };