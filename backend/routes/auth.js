const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

// Rute Publik
router.post('/register', authController.register);
router.post('/login', authController.login);

// Rute Privat (Dijaga oleh authMiddleware)
router.get('/me', authMiddleware, authController.getMe);

module.exports = router;