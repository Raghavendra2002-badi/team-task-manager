import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// 1. Ensure this file exists in src/
import './index.css' 

// 2. Import the main App component
import App from './App.jsx'

// 3. Import your Context Provider
// Ensure the path and capitalization match your sidebar (e.g., /context/AuthContext.jsx)
import { AuthProvider } from './context/AuthContext.jsx'

// Get the root element from index.html
const rootElement = document.getElementById('root');

// Safety check: if 'root' is missing in index.html, the app won't start
if (!rootElement) {
  console.error("Failed to find the root element. Check your index.html file.");
} else {
  createRoot(rootElement).render(
    <StrictMode>
      {/* 
          Stateless Auth Strategy:
          Wrapping App in AuthProvider allows every component to 
          access the JWT token and user state.
      */}
      <AuthProvider>
        <App />
      </AuthProvider>
    </StrictMode>,
  )
}