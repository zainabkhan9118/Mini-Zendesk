import api from '../lib/api';

export const loginUser = async (username, password) => {
    const response = await api.post('/auth/login/', { username, password });
    return response.data;
};

export const fetchCurrentUser = async () => {
    const response = await api.get('/me/');
    return response.data;
};
