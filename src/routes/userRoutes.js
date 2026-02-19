const express = require('express');
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

const router = express.Router();

// Route to create a new user
router.post('/', authMiddleware, roleMiddleware(['admin']), userController.createUser);

// Route to get user details
router.get('/:id', authMiddleware, userController.getUser);

// Route to update user details
router.put('/:id', authMiddleware, roleMiddleware(['admin']), userController.updateUser);

// Route to delete a user (soft delete)
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), userController.deleteUser);

// Route to get all users with filtering, pagination, and sorting
router.get('/', authMiddleware, userController.getAllUsers);

module.exports = router;