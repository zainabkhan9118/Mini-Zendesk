import api from '../lib/api';

//get all comments
export const getComments = async () => {
    const response = await api.get(`/comments/`);
    return response.data;
};

//get comments by ticket id
export const getCommentsByTicketId = async (ticketId) => {
    const response = await api.get(`/comments/?ticket=${ticketId}`);
    return response.data;
};

//create comment
export const createComment = async (commentData) => {
    const response = await api.post('/comments/', commentData);
    return response.data;
};

//delete comment
export const deleteComment = async (id) => {
    const response = await api.delete(`/comments/${id}/`);
    return response.data;
};

//update comment
export const updateComment = async (id, commentData) => {
    const response = await api.put(`/comments/${id}/`, commentData);
    return response.data;
};

//patch comment
export const patchComment = async (id, commentData) => {
    const response = await api.patch(`/comments/${id}/`, commentData);
    return response.data;
};
