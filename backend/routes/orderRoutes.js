const express = require('express');
const { createOrder, confirmPayment } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createOrder);
router.post('/:id/confirm', protect, confirmPayment);

module.exports = router;