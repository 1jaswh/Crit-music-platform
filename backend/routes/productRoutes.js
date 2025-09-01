const express = require('express');
const { getProducts, getProductById, addFavorite } = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/:id/favorite', protect, addFavorite);

module.exports = router;