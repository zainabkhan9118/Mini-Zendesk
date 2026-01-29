import api from '../lib/api';

//Get Attachments 
export const getAttachments = async (params = { page: 1 }) => {
    const response = await api.get(`/attachments/`, { params });
    return response.data;
};

//Post Attachments
export const createAttachments = async (attachmentData) => {
    const response = await api.post(`/attachments/`, attachmentData);
    return response.data;
};