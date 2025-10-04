// backend/routes/auth.js
const express = require('express');
const authController = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/login', authController.login);
router.post('/signup', authController.signup);
router.post('/forgot-password', authController.forgotPassword);
router.patch('/reset-password/:token', authController.resetPassword);
router.post('/logout', authController.logout);

// Protect all routes after this middleware
router.use(protect);

router.patch('/update-password', authController.updatePassword);

module.exports = router;