import React, { createContext, useState, useEffect } from 'react';

// Create the context
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 1. Initialize Auth State
  useEffect(() => {
    // Check if a token and name exist in localStorage on page refresh
    const token = localStorage.getItem('token');
    const storedName = localStorage.getItem('userName');

    if (token) {
      // Restore the user state so the Navbar doesn't reset to "User"
      setUser({ 
        loggedIn: true, 
        name: storedName || "User" 
      }); 
    }
    setLoading(false);
  }, []);

  // 2. Login Function
  const login = (token, userData) => {
    // Store data in browser storage (Stateless)
    localStorage.setItem('token', token);
    localStorage.setItem('userName', userData.name);
    
    // Update global state immediately
    setUser({ 
      loggedIn: true, 
      name: userData.name 
    });
  };

  // 3. Logout Function
  const logout = () => {
    // Clear everything
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    setUser(null);
    
    // Redirect to login
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {/* 
          We wait for 'loading' to be false so the app doesn't 
          flicker or show a protected route before we check localStorage 
      */}
      {!loading && children}
    </AuthContext.Provider>
  );
};