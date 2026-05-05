const express = require('express');
const router = express.Router();

// 1. Import Controllers
// Added 'deleteProject' and 'getProjectMembers' to the imports
const { 
  getProjects, 
  createProject, 
  getProjectById,
  deleteProject,
  getProjectMembers
} = require('../controllers/projectController');

// 2. Import Auth Middleware
const { protect } = require('../middleware/authMiddleware');

/**
 * @route   GET /api/projects
 * @desc    Get all projects for the logged-in user
 * @access  Private
 */
router.get('/', protect, getProjects);

/**
 * @route   POST /api/projects
 * @desc    Create a new project/board
 * @access  Private
 */
router.post('/', protect, createProject);

/**
 * @route   GET /api/projects/:id
 * @desc    Get a single project's details
 * @access  Private
 */
router.get('/:id', protect, getProjectById);

/**
 * @route   DELETE /api/projects/:id
 * @desc    Delete a project and its associated tasks
 * @access  Private
 */
router.delete('/:id', protect, deleteProject);

/**
 * @route   GET /api/projects/:id/members
 * @desc    Get all members assigned to a project
 * @access  Private
 */
router.get('/:id/members', protect, getProjectMembers);

module.exports = router;