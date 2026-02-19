const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validateRegistration, validateLogin } = require('../validators/userValidator');

// Registration route
router.post('/register', validateRegistration, authController.register);

// Login route
router.post('/login', validateLogin, authController.login);

// Token refresh route (if applicable)
router.post('/refresh-token', authController.refreshToken);

module.exports = router;