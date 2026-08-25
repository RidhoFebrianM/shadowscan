import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add any auth tokens here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    throw error;
  }
);

// API Methods
export const scanDomain = (domain) => api.post('/scan/domain', { domain });
export const scanEmail = (email) => api.post('/scan/email', { email });
export const scanUsername = (username) => api.post('/scan/username', { username });
export const scanIP = (ip) => api.post('/scan/ip', { ip });
export const scanWebsite = (url) => api.post('/scan/website', { url });
export const scanSocial = (username) => api.post('/scan/social', { username });

export default api;