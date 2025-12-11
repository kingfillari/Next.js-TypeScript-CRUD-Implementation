import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for logging (optional)
api.interceptors.request.use(
  (config) => {
    console.log(`📤 ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`📥 Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ Response Error:', error.response?.status, error.config?.url);
    return Promise.reject(error);
  }
);

// Items API
export const itemApi = {
  // Get all items
  getAll: () => api.get('/items'),
  
  // Get single item
  getById: (id: string) => api.get(`/items/${id}`),
  
  // Create item
  create: (data: any) => api.post('/items', data),
  
  // Update item
  update: (id: string, data: any) => api.put(`/items/${id}`, data),
  
  // Delete item
  delete: (id: string) => api.delete(`/items/${id}`),
};

export default api;