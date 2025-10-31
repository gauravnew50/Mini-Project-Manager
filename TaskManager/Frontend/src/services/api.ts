import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Add a request interceptor to include the auth token in all requests
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (username: string, password: string) => 
    axios.post(`${API_URL}/auth/login`, { username, password }),
  
  register: (username: string, email: string, password: string) => 
    axios.post(`${API_URL}/auth/register`, { username, email, password })
};

// Projects API
export const projectsAPI = {
  getProjects: () => 
    axios.get(`${API_URL}/projects`),
  
  getProject: (id: string) => 
    axios.get(`${API_URL}/projects/${id}`),
  
  createProject: (name: string, description: string) => 
    axios.post(`${API_URL}/projects`, { name, description }),
  
  deleteProject: (id: number) => 
    axios.delete(`${API_URL}/projects/${id}`)
};

// Tasks API
export const tasksAPI = {
  createTask: (projectId: string, title: string, description: string) => 
    axios.post(`${API_URL}/projects/${projectId}/tasks`, { title, description }),
  
  updateTask: (taskId: number, title: string, description: string, isCompleted: boolean) => 
    axios.put(`${API_URL}/tasks/${taskId}`, { title, description, isCompleted }),
  
  deleteTask: (taskId: number) => 
    axios.delete(`${API_URL}/tasks/${taskId}`)
};

export default {
  authAPI,
  projectsAPI,
  tasksAPI
};