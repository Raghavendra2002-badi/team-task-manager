const Task = require('../models/Task');
const Project = require('../models/Project');

// Checks if the user is the Admin/Creator of a specific project
const isAdmin = async (req, res, next) => {
  try {
    const projectId = req.params.projectId || req.body.projectId;
    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (project.owner.toString() === req.user.id) {
      next();
    } else {
      res.status(403).json({ message: 'Access denied: Admin rights required' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error during role check' });
  }
};

// ADDED THIS: Logic for Member vs Admin task updates
const canUpdateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    // Allow if user is the assignee OR the project owner
    if (task.assignee.toString() === req.user.id || req.user.role === 'Admin') {
      next();
    } else {
      res.status(403).json({ message: "Access denied: You can only update your assigned tasks" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// EXPORT BOTH FUNCTIONS
module.exports = { isAdmin, canUpdateTask };