import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Pages (Ensure these files exist in src/pages/)
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProjectDetail from './pages/ProjectDetail';

// Optional CSS - Ensure App.css exists or comment this out
import './App.css';

function App() {
  // This log will tell us if the App is even starting
  console.log("React App initialized successfully");

  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* Main Dashboard - The root route */}
          <Route path="/" element={<Dashboard />} />
          
          {/* Authentication Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Project Details */}
          <Route path="/project/:id" element={<ProjectDetail />} />
          
          {/* 404 Handler - If this doesn't show up when you visit /xyz, 
              the Router itself is broken */}
          <Route path="*" element={
            <div className="p-20 text-center">
              <h1 className="text-2xl font-bold">404</h1>
              <p>Page not found. Check your URL.</p>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;