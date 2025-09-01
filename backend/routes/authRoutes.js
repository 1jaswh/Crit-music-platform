const express = require('express');
const { registerUser, loginUser, recoverPassword, updateProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/recover', recoverPassword);
router.put('/profile', protect, updateProfile);

module.exports = router;