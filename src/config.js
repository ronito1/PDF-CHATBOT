// API configuration for development and production
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? '/api'  // Use relative path for production (Vercel)
  : 'http://127.0.0.1:8000';  // Use localhost for development

export default API_BASE_URL;
