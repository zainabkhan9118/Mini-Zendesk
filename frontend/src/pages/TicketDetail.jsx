import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTicket } from '../api/tickets';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Spinner } from '../components/ui/spinner';
import { cn } from '../lib/utils';
import { ArrowLeft } from 'lucide-react';
import CommentSection from '../components/tickets/CommentSection';

const TicketDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [ticket, setTicket] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTicket = async () => {
            try {
                const data = await getTicket(id);
                setTicket(data);
            } catch (error) {
                console.error("Failed to fetch ticket", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTicket();
    }, [id]);

    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Spinner size="lg" />
            </div>
        );
    }

    if (!ticket) {
        return (
            <div className="text-center py-12">
                <h3 className="text-lg font-medium text-gray-900">Ticket not found</h3>
                <Button variant="link" onClick={() => navigate('/tickets')}>
                    Back to Tickets
                </Button>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <Button variant="ghost" className="pl-0 gap-2" onClick={() => navigate('/tickets')}>
                <ArrowLeft className="h-4 w-4" />
                Back to Tickets
            </Button>

            <Card>
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <div className="space-y-1">
                            <CardTitle className="text-2xl">{ticket.subject}</CardTitle>
                            <p className="text-sm text-gray-500">
                                Ticket #{ticket.id} • Created on {new Date(ticket.created_at).toLocaleString()}
                            </p>
                        </div>
                        <span className={cn(
                            "inline-flex items-center rounded-full px-3 py-1 text-sm font-medium",
                            ticket.status === 'NEW' && "bg-blue-100 text-blue-800",
                            ticket.status === 'OPEN' && "bg-green-100 text-green-800",
                            ticket.status === 'SOLVED' && "bg-gray-100 text-gray-800",
                            ticket.status === 'CLOSED' && "bg-gray-800 text-white"
                        )}>
                            {ticket.status}
                        </span>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="block text-gray-500 font-medium">Priority</span>
                            <span className="capitalize">{ticket.priority.toLowerCase()}</span>
                        </div>
                        <div>
                            <span className="block text-gray-500 font-medium">Requested By</span>
                            <span>{ticket.requester_name}</span>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                        <span className="block text-gray-500 font-medium mb-2">Description</span>
                        <div className="whitespace-pre-wrap text-gray-800 bg-gray-50 p-4 rounded-md">
                            {ticket.description}
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardContent>
                    <CommentSection ticketId={id} />
                </CardContent>
            </Card>
        </div>
    );
};

export default TicketDetail;
