import { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/index'; 
import Navbar from '../components/Navbar'; 
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProject, setNewProject] = useState({ name: '', description: '' });

  // 1. Fetch Boards from Backend
  const fetchProjects = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/projects');
      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch failed:", err);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // 2. Create Board Function
  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await API.post('/projects', newProject);
      setNewProject({ name: '', description: '' }); 
      setIsModalOpen(false); 
      fetchProjects(); 
    } catch (err) {
      console.error("Creation failed:", err);
      alert("Failed to create board. Make sure you are logged in.");
    }
  };

  // 3. DELETE Board Function (New Feature)
  const handleDeleteProject = async (e, projectId) => {
    // Prevent the click from triggering the <Link> and opening the board
    e.preventDefault();
    e.stopPropagation();

    if (window.confirm("Are you sure you want to delete this board?")) {
      try {
        await API.delete(`/projects/${projectId}`);
        // Filter out the deleted project so it disappears from the grid immediately
        setProjects(projects.filter(p => p._id !== projectId));
      } catch (err) {
        console.error("Delete failed:", err);
        alert("Failed to delete the board. Only the owner can delete this board.");
      }
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-xl font-semibold text-gray-600 animate-pulse">Loading workspace...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-6xl mx-auto p-8">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              My Boards
            </h2>
            <p className="text-gray-500 mt-1">
              Select a project to manage your team's tasks
            </p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-95"
          >
            + New Board
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.length > 0 ? (
            projects.map((project) => (
              <Link key={project._id} to={`/project/${project._id}`} className="group relative">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 group-hover:border-blue-500 group-hover:shadow-xl transition-all duration-300 h-64 flex flex-col">
                  
                  {/* Delete Button (Visible on Hover) */}
                  <button 
                    onClick={(e) => handleDeleteProject(e, project._id)}
                    className="absolute top-4 right-4 p-2 bg-red-50 text-red-500 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-red-500 hover:text-white transition-all z-10"
                    title="Delete Board"
                  >
                    🗑️
                  </button>

                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors pr-8">
                    {project?.name}
                  </h3>
                  <p className="text-gray-500 text-sm line-clamp-3 mb-6 flex-grow">
                    {project?.description || "No description provided."}
                  </p>
                  <div className="text-blue-600 text-xs font-bold uppercase tracking-widest flex items-center">
                    Open Board 
                    <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full py-24 bg-white rounded-3xl border-2 border-dashed border-gray-200 text-center shadow-inner">
              <div className="text-5xl mb-6">📁</div>
              <p className="text-gray-500 font-medium text-lg">Your dashboard is currently empty.</p>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="text-blue-600 font-bold hover:text-blue-800 transition-colors mt-3 inline-block"
              >
                Create your first board to get started
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Create Board Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">New Project</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <form onSubmit={handleCreate}>
              <div className="mb-5">
                <label className="block text-sm font-bold text-gray-700 mb-2">Board Name</label>
                <input 
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all"
                  placeholder="e.g. Employee Management System"
                  required
                  value={newProject.name}
                  onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                />
              </div>
              <div className="mb-8">
                <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                <textarea 
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all"
                  placeholder="What are the goals of this project?"
                  rows="3"
                  value={newProject.description}
                  onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                />
              </div>
              <div className="flex gap-4">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 text-gray-500 font-bold hover:bg-gray-100 rounded-2xl"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-100 active:scale-95 transition-all"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;