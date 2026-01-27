import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getTicket, updateTicket } from '../api/tickets';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/card';
import { Spinner } from '../components/ui/spinner';
import { toast } from 'sonner';

import { useAuth } from '../context/AuthContext';

const EditTicket = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const { user } = useAuth();

    const [formData, setFormData] = useState({
        subject: '',
        description: '',
        priority: 'LOW',
        status: 'NEW'
    });

    const isRequester = user?.role === 'REQUESTER' && !['OPEN', 'NEW'].includes(formData.status);

    useEffect(() => {
        const fetchTicket = async () => {
            try {
                const data = await getTicket(id);
                setFormData({
                    subject: data.subject,
                    description: data.description,
                    priority: data.priority,
                    status: data.status
                });
            } catch (error) {
                console.error('Failed to fetch ticket', error);
                toast.error("Cloud not load ticket details.");
                navigate('/tickets');
            } finally {
                setLoading(false);
            }
        };

        fetchTicket();
    }, [id, navigate]);

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            await updateTicket(id, formData);
            toast.success('Ticket updated successfully!');
            navigate('/tickets');
        } catch (error) {
            console.error('Failed to update ticket', error);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Spinner size="lg" />
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            {isRequester && (
                <div className="mb-4 p-4 rounded-md bg-yellow-100 text-yellow-800">
                    You cannot edit the details of a ticket once it is Solved or Closed.
                </div>
            )}
            <Card>
                <CardHeader>
                    <CardTitle>Edit Ticket #{id}</CardTitle>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="subject">Subject</Label>
                            <Input
                                id="subject"
                                value={formData.subject}
                                disabled={isRequester}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <textarea
                                id="description"
                                className="flex min-h-[120px] w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
                                value={formData.description}
                                disabled={isRequester}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="priority">Priority</Label>
                                <select
                                    id="priority"
                                    className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={formData.priority}
                                    disabled={isRequester}
                                    onChange={handleChange}
                                >
                                    <option value="LOW">Low</option>
                                    <option value="MEDIUM">Medium</option>
                                    <option value="HIGH">High</option>
                                    <option value="URGENT">Urgent</option>
                                </select>
                            </div>
                            {/* Only Agents/Admins can change status */}
                            {['AGENT', 'ADMIN'].includes(user?.role) && (
                                <div className="space-y-2">
                                    <Label htmlFor="status">Status</Label>
                                    <select
                                        id="status"
                                        className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
                                        value={formData.status}
                                        disabled={isRequester}
                                        onChange={handleChange}
                                    >
                                        <option value="NEW">New</option>
                                        <option value="OPEN">Open</option>
                                        <option value="PENDING">Pending</option>
                                        <option value="SOLVED">Solved</option>
                                        <option value="CLOSED">Closed</option>
                                    </select>
                                </div>
                            )}
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => navigate('/tickets')}>
                            Cancel
                        </Button>
                        
                        {!isRequester && (
                            <Button type="submit" disabled={submitting}>
                                {submitting ? 'Saving...' : 'Save Changes'}
                            </Button>
                        )}
                        
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
};

export default EditTicket;
