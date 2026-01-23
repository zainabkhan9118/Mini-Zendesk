import axios from 'axios';
import { toast } from 'sonner';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
});

// Add a request interceptor to attach the auth token if it exists
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Add a response interceptor to handle errors globally
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        const message = error.response?.data?.detail || 'An unexpected error occurred';

        if (status === 401) {
            // Token expired or invalid - let AuthContext handle cleanup if needed
            // or redirect to login
            console.warn('Unauthorized access');
        } else if (status === 403) {
            toast.error('Permission Denied', {
                description: message || "You don't have permission to perform this action.",
            });
        } else if (status >= 500) {
            toast.error('Server Error', {
                description: message || 'Something went wrong on our end. Please try again later.',
            });
        } else if (!status) {
            toast.error('Network Error', {
                description: 'Please check your internet connection.',
            });
        }

        return Promise.reject(error);
    }
);

export default api;
