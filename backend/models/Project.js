const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  // The display name of the board (e.g., "Product Launch")
  name: { 
    type: String, 
    required: [true, 'Project name is required'],
    trim: true 
  },
  
  // Optional detailed description
  description: { 
    type: String,
    trim: true 
  },
  
  // The ID of the user who created the board
  owner: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },

  /**
   * MEMBERS ARRAY: 
   * This is critical for your 'getProjects' logic. 
   * It stores a list of users who have access to this board.
   */
  members: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
  }],

  // Automatically track when the board was created
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
}, {
  // Automatically adds 'updatedAt' fields
  timestamps: true 
});

module.exports = mongoose.model('Project', ProjectSchema);