const Task = require('../models/Task');
const Project = require('../models/Project');

/**
 * @desc    Create a new task within a project
 * @route   POST /api/tasks/:projectId
 */
exports.createTask = async (req, res) => {
  try {
    const { title, description, priority, deadline } = req.body;
    const { projectId } = req.params;

    // 1. Verify project exists
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // 2. Create the task
    // CRITICAL: We use 'owner' to match your Task Model
    const task = await Task.create({
      title,
      description: description || '',
      project: projectId, 
      owner: req.user.id, // Must match 'owner' in Task.js model
      status: 'To Do',
      priority: priority || 'Medium',
      deadline: deadline || null
    });

    // 3. Link task to Project array
    await Project.findByIdAndUpdate(projectId, {
      $push: { tasks: task._id }
    });

    res.status(201).json(task);
  } catch (error) {
    console.error("❌ Task Creation Failed:", error.message);
    res.status(400).json({ message: error.message });
  }
};

/**
 * @desc    Get all tasks for a specific project
 * @route   GET /api/tasks/:projectId
 */
exports.getProjectTasks = async (req, res) => {
  try {
    const { projectId } = req.params;

    const tasks = await Task.find({ project: projectId })
      .populate('owner', 'name email') // Populate 'owner' instead of 'assignedTo'
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc    Update task status
 * @route   PATCH /api/tasks/:taskId
 */
exports.updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const task = await Task.findByIdAndUpdate(
      req.params.taskId,
      { status },
      { new: true }
    );

    if (!task) return res.status(404).json({ message: 'Task not found' });
    
    res.json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};