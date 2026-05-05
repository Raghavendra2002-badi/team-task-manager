const express = require('express');
const router = express.Router();

// 1. Import the Controllers
// Ensure updateTaskStatus is included if you want to change 'To Do' to 'Done'
const { 
  createTask, 
  getProjectTasks, 
  updateTaskStatus 
} = require('../controllers/taskController');

// 2. Import Auth Middleware
// This is critical so 'req.user.id' is available for the 'owner' field
const { protect } = require('../middleware/authMiddleware');

/**
 * @route   POST /api/tasks/:projectId
 * @desc    Create a new task for a specific board
 * @access  Private
 */
router.post('/:projectId', protect, createTask);

/**
 * @route   GET /api/tasks/:projectId
 * @desc    Get all tasks belonging to a specific board
 * @access  Private
 */
router.get('/:projectId', protect, getProjectTasks);

/**
 * @route   PATCH /api/tasks/:taskId
 * @desc    Update task status (e.g., move to 'In Progress' or 'Done')
 * @access  Private
 */
router.patch('/:taskId', protect, updateTaskStatus);

module.exports = router;