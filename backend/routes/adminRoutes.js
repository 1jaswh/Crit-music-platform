const express = require('express');
const { addProduct, editProduct, deleteProduct, getOrders, getAnalytics } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/products', protect, admin, addProduct);
router.put('/products/:id', protect, admin, editProduct);
router.delete('/products/:id', protect, admin, deleteProduct);
router.get('/orders', protect, admin, getOrders);
router.get('/analytics', protect, admin, getAnalytics);

module.exports = router;