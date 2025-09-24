const express = require('express');
const router = express.Router();
const userController = require('../Controllers/userController');
const verifyJWT = require('../middleware/auth');
const { verifyAdmin } = require('../middleware/roleAuth');

// POST: Add a new user
router.post('/', userController.createUser);

// GET: Get user role by email
router.get('/:email/role', verifyJWT, userController.getUserRole);

// PATCH: Update user role
router.patch('/role/:email', verifyJWT, verifyAdmin, userController.updateUserRole);

// GET: Get all users (with optional role filter)
router.get('/', verifyJWT, verifyAdmin, userController.getAllUsers);

// GET: Get user statistics (must be before /:email/role route)
router.get('/stats', verifyJWT, verifyAdmin, userController.getUserStats);

module.exports = router;