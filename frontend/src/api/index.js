import axios from 'axios';

// 1. Create the Axios instance
const API = axios.create({
  // Uses environment variable if available, otherwise defaults to local backend
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Request Interceptor: Attach the Token to EVERY request
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      // Injects the Bearer token into the headers for the Backend Guard (Middleware)
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 3. Response Interceptor: Handle "Dead" Tokens (Stateless Cleanup)
API.interceptors.response.use(
  (response) => response, // If request is successful, pass the response through
  (error) => {
    // If Backend returns 401, the token is invalid or expired
    if (error.response && error.response.status === 401) {
      console.warn("Session expired. Redirecting to login...");
      
      // Clear the local storage so the app doesn't keep trying with a bad token
      localStorage.removeItem('token');
      localStorage.removeItem('userName'); 
      
      // Force redirect to login to keep the app secure
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default API;