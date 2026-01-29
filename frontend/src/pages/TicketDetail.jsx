import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTicket } from '../api/tickets';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Spinner } from '../components/ui/spinner';
import { cn } from '../lib/utils';
import { ArrowLeft, UserCircle, Paperclip, Download, FileText } from 'lucide-react';
import CommentSection from '../components/tickets/CommentSection';
import AssigneeDropdown from '../components/tickets/AssigneeDropdown'; 
import { useAuth } from '../context/AuthContext'; 

const TicketDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth(); 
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
        <div className="max-w-5xl mx-auto space-y-6 px-4"> {/* Widened layout for sidebar */}
            <Button variant="ghost" className="pl-0 gap-2" onClick={() => navigate('/tickets')}>
                <ArrowLeft className="h-4 w-4" />
                Back to Tickets
            </Button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content: Subject, Description, and Comments */}
                <div className="lg:col-span-2 space-y-6">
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
                            <div className="pt-4 border-t border-gray-100">
                                <span className="block text-gray-500 font-medium mb-2">Description</span>
                                <div className="whitespace-pre-wrap text-gray-800 bg-gray-50 p-4 rounded-md">
                                    {ticket.description} 
                                </div>
                            </div>

                            {/* Attachment div */}
                            {ticket.attachments && ticket.attachments.length > 0 && (
                            <div className="pt-6 border-t border-gray-100">
                                <div className="flex items-center gap-2 mb-3">
                                    <Paperclip className="h-4 w-4 text-gray-500" />
                                    <span className="text-gray-500 font-medium">Attachments</span>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {ticket.attachments.map((file) => (
                                        <a
                                            key={file.id}
                                            href={file.file} 
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 hover:border-blue-200 transition-all group"
                                        >
                                                <div className="flex items-center gap-3 overflow-hidden">
                                                    <div className="bg-blue-50 p-2 rounded text-blue-600">
                                                        <FileText className="h-4 w-4" />
                                                    </div>
                                                    <span className="text-sm font-medium text-gray-700 truncate">
                                                        
                                                        {file.file.split('/').pop()} 
                                                    </span>
                                                </div>
                                                <Download className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="pt-6">
                            <CommentSection ticketId={id} userRole={user?.role} /> 
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar: Metadata & Actions */}
                <div className="space-y-6">
                    <Card>
                        <CardContent className="p-4 space-y-6">
                            <div className="space-y-4">
                                <div>
                                    <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Priority</span>
                                    <span className="text-sm font-medium capitalize">{ticket.priority.toLowerCase()} </span>
                                </div>
                                <div>
                                    <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Requested By</span>
                                    <span className="text-sm font-medium">{ticket.requester_name} </span>
                                </div>
                                
                                <div className="pt-4 border-t">
                                    {/* Assignment Section (Only for Agents/Admins) */}
                                    {['AGENT', 'ADMIN'].includes(user?.role) ? (
                                        <AssigneeDropdown 
                                            ticketId={ticket.id} 
                                            currentAssigneeId={ticket.assigned_to} 
                                            userRole={user?.role} 
                                        /> 
                                    ) : (
                                        <div>
                                            <span className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Assigned To</span>
                                            <div className="flex items-center gap-2 mt-1">
                                                <UserCircle className="h-4 w-4 text-gray-400" />
                                                <span className="text-sm font-medium">
                                                    {ticket.assigned_to_name || "Unassigned"} 
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            {/* Option for Agents/Admins to jump to Edit for status changes */}
                            {['AGENT', 'ADMIN'].includes(user?.role) && (
                                <Button 
                                    className="w-full" 
                                    variant="outline"
                                    onClick={() => navigate(`/tickets/${ticket.id}/edit`)}
                                >
                                    Manage Workflow 
                                </Button>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default TicketDetail;