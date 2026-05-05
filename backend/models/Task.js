const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  // 1. Task Title (e.g., "Collect brain MRI image dataset")
  title: { 
    type: String, 
    required: [true, 'Task title is required'],
    trim: true 
  },

  // 2. Optional detailed description of the task
  description: { 
    type: String,
    trim: true 
  },

  // 3. Status with Restricted Options (Matches your frontend dropdown)
  status: { 
    type: String, 
    enum: ['To Do', 'In Progress', 'Done'], 
    default: 'To Do' 
  },

  // 4. Priority Levels for better task management
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },

  // 5. Link to the Project (The 'id' passed from your URL)
  project: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Project', 
    required: [true, 'A task must belong to a project'] 
  },

  // 6. Link to the User (Creator/Owner of the task)
  owner: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },

  // 7. Dates and Deadlines
  dueDate: { 
    type: Date 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
}, {
  // Automatically adds 'updatedAt' whenever you change the status
  timestamps: true 
});

module.exports = mongoose.model('Task', TaskSchema);