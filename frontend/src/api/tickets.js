import api from '../lib/api';

// Get all tickets
export const getTickets = async (params = { page: 1 }) => {
    const response = await api.get(`/tickets/`, { params });
    return response.data;
};

export const getTicket = async (id) => {
    const response = await api.get(`/tickets/${id}/`);
    return response.data;
};

export const createTicket = async (ticketData) => {
    const response = await api.post('/tickets/', ticketData);
    return response.data;
};

export const deleteTicket = async (id) => {
    const response = await api.delete(`/tickets/${id}/`);
    return response.data;
};

export const updateTicket = async (id, ticketData) => {
    const response = await api.put(`/tickets/${id}/`, ticketData);
    return response.data;
};

export const patchTicket = async (id, ticketData) => {
    const response = await api.patch(`/tickets/${id}/`, ticketData);
    return response.data;
};

//GET TICKET SUMMARY
export const getTicketSummary = async() => {
    const response = await api.get(`/tickets/summary`);
    return response.data
}