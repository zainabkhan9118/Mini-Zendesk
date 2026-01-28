import api from '../lib/api';

export const getAgents = async () => {
    const response = await api.get('/users/?role=AGENT');
    return response.data;
};