import React, { useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
// Import the context to access user data and logout logic
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const navigate = useNavigate();
  // Pull 'user' and 'logout' from your AuthContext
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    // Use the logout function from context to ensure the global state updates
    logout(); 
    navigate('/login'); 
  };

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      {/* Clicking the logo takes you back to the Dashboard */}
      <Link to="/" className="text-xl font-bold text-blue-600 tracking-tight flex items-center gap-2">
        <span>🚀</span> TeamTask Manager
      </Link>

      <div className="flex items-center gap-4">
        {/* 
           Display the user's name if available in the context.
           We use 'user?.name' to safely check if the name exists.
        */}
        <span className="text-gray-600 hidden sm:block">
          Welcome, <span className="font-semibold text-gray-800">{user?.name || "User"}</span>
        </span>

        <button 
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition active:scale-95"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;