import api from '../lib/api';

export const getAgents = async () => {
    const response = await api.get('/users/?role=AGENT');
    return response.data;
};

//REGISTER USER 
export const createAgentUser = async (formData) => {
    const response = await api.post('/users/', formData);
    return response.data;
};

//DELETE USERS
export const deleteUsers = async (id) => {
    const response = await api.delete(`/users/${id}/`);
    return response.data;
};