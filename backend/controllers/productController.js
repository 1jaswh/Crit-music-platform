const Product = require('../models/Product');

// Get all products
const getProducts = async (req, res) => {
  const { genre, tempo, style, search } = req.query;
  let query = {};
  if (genre) query.genre = genre;
  if (tempo) query.tempo = { $gte: tempo };
  if (style) query.style = style;
  if (search) query.name = { $regex: search, $options: 'i' };

  const products = await Product.find(query).limit(20); // Pagination placeholder
  res.json(products);
};

// Get single product
const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) res.json(product);
  else res.status(404).json({ msg: 'Product not found' });
};

// Add to favorites
const addFavorite = async (req, res) => {
  const user = await User.findById(req.user.id);
  user.favorites.push(req.params.id);
  await user.save();
  res.json({ msg: 'Added to favorites' });
};

module.exports = { getProducts, getProductById, addFavorite };