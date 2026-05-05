import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/index';
import Navbar from '../components/Navbar';

const ProjectDetail = () => {
  const { id } = useParams(); // Matches :id in App.jsx
  const navigate = useNavigate();
  
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // 1. Fetch Project and its Tasks
  const fetchProjectData = async () => {
    try {
      setLoading(true);
      console.log("Fetching Project with ID:", id);

      // Get Project Details from /api/projects/:id
      const projectRes = await API.get(`/projects/${id}`);
      setProject(projectRes.data);

      // Get Tasks from /api/tasks/:id
      const tasksRes = await API.get(`/tasks/${id}`);
      setTasks(tasksRes.data || []);
    } catch (err) {
      console.error("API Error:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchProjectData();
  }, [id]);

  // 2. Add a New Task
  const handleAddTask = async (e) => {
    if (e) e.preventDefault();
    if (!newTaskTitle.trim()) return;

    try {
      // Backend route: router.post('/:projectId', protect, createTask);
      const { data } = await API.post(`/tasks/${id}`, { 
        title: newTaskTitle,
        status: 'To Do'
      });

      setTasks([data, ...tasks]); // Add new task to the top
      setNewTaskTitle(''); 
    } catch (err) {
      console.error("Add task error:", err);
      alert("Failed to add task.");
    }
  };

  // 3. Update Task Status
  const updateTaskStatus = async (taskId, newStatus) => {
    try {
      // Backend route: router.patch('/:taskId', updateTaskStatus);
      await API.patch(`/tasks/${taskId}`, { status: newStatus });
      
      setTasks(tasks.map(t => t._id === taskId ? { ...t, status: newStatus } : t));
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-10 text-center font-semibold">Loading Project...</div>
    </div>
  );
  
  if (!project) return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-10 text-center">
        <h2 className="text-red-500 text-xl font-bold">Project not found.</h2>
        <p className="text-gray-500 mt-2">The ID "{id}" does not exist in the database.</p>
        <button onClick={() => navigate('/')} className="text-blue-500 underline mt-4">
          Return to Dashboard
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-4xl mx-auto p-8">
        {/* Project Header */}
        <div className="mb-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <button 
            onClick={() => navigate('/')} 
            className="text-blue-600 hover:text-blue-800 font-medium mb-4 flex items-center gap-1 transition"
          >
            ← Back to Boards
          </button>
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">{project.name}</h2>
          <p className="text-gray-600 mt-2 leading-relaxed">{project.description}</p>
        </div>

        {/* --- TASKS SECTION --- */}
        <div className="mt-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <h3 className="text-2xl font-bold text-gray-800">Tasks</h3>
            <form onSubmit={handleAddTask} className="flex w-full sm:w-auto gap-2">
              <input 
                type="text" 
                placeholder="What needs to be done?" 
                className="flex-1 sm:w-64 border border-gray-200 p-3 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none shadow-sm transition"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
              />
              <button 
                type="submit"
                className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition-all active:scale-95 shadow-md shadow-green-100"
              >
                + Add Task
              </button>
            </form>
          </div>

          <div className="space-y-4">
            {tasks.length > 0 ? (
              tasks.map(task => (
                <div key={task._id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center group hover:border-blue-200 transition-colors">
                  <div className="flex flex-col">
                    <h4 className="font-bold text-gray-800 group-hover:text-blue-700 transition-colors">{task.title}</h4>
                    <span className={`text-[10px] mt-1 px-2 py-0.5 rounded-full w-fit font-black uppercase tracking-wider ${
                      task.status === 'Done' ? 'bg-green-100 text-green-600' : 
                      task.status === 'In Progress' ? 'bg-blue-100 text-blue-600' : 
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {task.status}
                    </span>
                  </div>
                  <select 
                    value={task.status} 
                    className="text-xs font-bold border-none rounded-lg p-2 bg-gray-50 cursor-pointer outline-none focus:ring-2 focus:ring-blue-500 transition"
                    onChange={(e) => updateTaskStatus(task._id, e.target.value)}
                  >
                    <option value="To Do">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Done">Done</option>
                  </select>
                </div>
              ))
            ) : (
              <div className="text-center py-16 text-gray-400 bg-white rounded-3xl border-2 border-dashed border-gray-200">
                <p className="text-lg font-medium">No tasks yet.</p>
                <p className="text-sm">Use the box above to add your first goal!</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProjectDetail;