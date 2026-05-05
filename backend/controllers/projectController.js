const Project = require('../models/Project');
const Task = require('../models/Task');

/**
 * @desc    Create a new project/board
 * @route   POST /api/projects
 */
exports.createProject = async (req, res) => {
  try {
    const { name, description } = req.body;

    const project = await Project.create({
      name,
      description,
      owner: req.user.id,
      members: [req.user.id] 
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * @desc    Get all projects for the logged-in user
 * @route   GET /api/projects
 */
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      $or: [
        { owner: req.user.id },
        { members: req.user.id }
      ]
    }).sort({ createdAt: -1 });

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch boards" });
  }
};

/**
 * @desc    Get a single project by ID
 * @route   GET /api/projects/:id
 */
exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('owner', 'name email')
      .populate('members', 'name email');

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: "Invalid project ID format" });
  }
};

/**
 * @desc    Delete a project and all its associated tasks
 * @route   DELETE /api/projects/:id
 */
exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Security Check: Only the owner can delete the board
    if (project.owner.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized to delete this board' });
    }

    // 1. Delete all tasks belonging to this project
    await Task.deleteMany({ project: req.params.id });

    // 2. Delete the project itself
    await project.deleteOne();

    res.json({ message: 'Board and tasks removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc    Get members of a specific project
 * @route   GET /api/projects/:id/members
 */
exports.getProjectMembers = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('members', 'name email');
    
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(project.members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};