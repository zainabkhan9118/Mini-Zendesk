import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTickets, deleteTicket } from '../api/tickets'; // Removed unused imports
import { Card, CardContent } from '../components/ui/card';
import { Spinner } from '../components/ui/spinner';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { useSearchParams } from 'react-router-dom';

const TicketList = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [showMyQueue, setShowMyQueue] = useState(false);

    const [searchParams, setSearchParams] = useSearchParams();

    // Filtering & Search State
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState(searchParams.get('status') || '');
    const [priorityFilter, setPriorityFilter] = useState('');

    const { user } = useAuth();

useEffect(() => {
    const fetchTickets = async () => {
        try {
            setLoading(true);

            // 1. Initialize params with the current page
            const params = { page: currentPage };
            if (showMyQueue) params.assigned_to = user.id;

            // 2. Add the filters to the API 'params' object
            if (statusFilter) params.status = statusFilter;
            if (priorityFilter) params.priority = priorityFilter;
            if (search) params.search = search;

            // 3. Update the URL for persistence (optional but good for UX)
            setSearchParams(params);

            // 4. Now the API call actually sends status/priority/search to the backend
            const data = await getTickets(params);
            setTickets(data.results);
            setTotalPages(Math.ceil(data.count / 10));
        } catch (error) {
            console.error("Failed to fetch tickets", error);
            toast.error("Failed to load tickets");
        } finally {
            setLoading(false);
        }
    };

    fetchTickets();
}, [currentPage, showMyQueue, user.id, search, statusFilter, priorityFilter]);

    const handlePrevious = () => {
        if (currentPage > 1) setCurrentPage(p => p - 1);
    };

    const handleNext = () => {
        if (currentPage < totalPages) setCurrentPage(p => p + 1);
    };

    const handleDelete = async (id) => {

        try {
            await deleteTicket(id);
            setTickets(tickets.filter(t => t.id !== id));
            toast.success('Ticket deleted successfully');
        } catch (error) {
            console.error('Failed to delete ticket', error);
            toast.error('Failed to delete ticket');
        }

    };

    // if (loading) {
    //     return (
    //         <div className="flex h-64 items-center justify-center">
    //             <Spinner size="lg" />
    //         </div>
    //     );
    // }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">
                    {showMyQueue ? 'My Queue' : (user?.role === 'AGENT' || user?.role === 'ADMIN' ? 'All Tickets' : 'My Tickets')}
                </h2>

                {/* Agent "My Queue" Toggle */}
                {(user?.role === 'AGENT' || user?.role === 'ADMIN') && (
                    <Button
                        variant={showMyQueue ? "default" : "outline"}
                        onClick={() => { setShowMyQueue(!showMyQueue); setCurrentPage(1); }}
                    >
                        {showMyQueue ? "Show All Tickets" : "Show My Queue"}
                    </Button>
                )}
            </div>


            {/* Filters & Search UI */}
            <Card className="p-4 bg-gray-50 border-dashed">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase">Search</label>
                        <input
                            type="text"
                            placeholder="Search subject..."
                            className="w-full mt-1 p-2 text-sm border rounded-md"
                            value={search}
                            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                        />
                    </div>
                    <div className="w-full md:w-48">
                        <label className="text-xs font-semibold text-gray-500 uppercase">Status</label>
                        <select
                            className="w-full mt-1 p-2 text-sm border rounded-md bg-white"
                            value={statusFilter}
                            onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                        >
                            <option value="">All Statuses</option>
                            <option value="NEW">New</option>
                            <option value="OPEN">Open</option>
                            <option value="PENDING">Pending</option>
                            <option value="SOLVED">Solved</option>
                            <option value="CLOSED">Closed</option>
                        </select>
                    </div>
                    <div className="w-full md:w-48">
                        <label className="text-xs font-semibold text-gray-500 uppercase">Priority</label>
                        <select
                            className="w-full mt-1 p-2 text-sm border rounded-md bg-white"
                            value={priorityFilter}
                            onChange={(e) => { setPriorityFilter(e.target.value); setCurrentPage(1); }}
                        >
                            <option value="">All Priorities</option>
                            <option value="LOW">Low</option>
                            <option value="MEDIUM">Medium</option>
                            <option value="HIGH">High</option>
                            <option value="URGENT">Urgent</option>
                        </select>
                    </div>
                    <div className="flex items-end">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => { setSearch(''); setStatusFilter(''); setPriorityFilter(''); setCurrentPage(1); }}
                            className="text-gray-500"
                        >
                            Clear
                        </Button>
                    </div>
                </div>
            </Card>

            <Card>
                <CardContent className="p-0">
                    <div className="relative w-full overflow-auto">
                        {loading && (
                             <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center">
                                 <Spinner size="lg" />
                             </div>
                        )}
                        <table className="w-full caption-bottom text-sm">
                            <thead className="[&_tr]:border-b">
                                <tr className="border-b transition-colors hover:bg-gray-100/50 data-[state=selected]:bg-gray-100">
                                    <th className="h-12 px-4 text-left align-middle font-medium text-gray-500">Subject</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-gray-500">Status</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-gray-500">Priority</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-gray-500">Requested By</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-gray-500">Assigned To</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-gray-500">Created</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-gray-500">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="[&_tr:last-child]:border-0">
                                {tickets.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="p-4 text-center text-gray-500">
                                            No tickets found.
                                        </td>
                                    </tr>
                                ) : (
                                    tickets.map((ticket) => (
                                        <tr key={ticket.id} className="border-b transition-colors hover:bg-gray-100/50">
                                            <td className="p-4 align-middle">
                                                <Link to={`/tickets/${ticket.id}`} className="font-medium text-blue-600 hover:underline">
                                                    {ticket.subject}
                                                </Link>
                                            </td>
                                            <td className="p-4 align-middle">
                                                <span className={cn(
                                                    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                                                    ticket.status === 'NEW' && "bg-blue-100 text-blue-800",
                                                    ticket.status === 'OPEN' && "bg-green-100 text-green-800",
                                                    ticket.status === 'SOLVED' && "bg-gray-100 text-gray-800",
                                                    ticket.status === 'CLOSED' && "bg-gray-800 text-white"
                                                )}>
                                                    {ticket.status}
                                                </span>
                                            </td>
                                            <td className="p-4 align-middle capitalize">{ticket.priority.toLowerCase()}</td>
                                            <td className="p-4 align-middle">{ticket.requester_name}</td>
                                            <td className="p-4 align-middle">
                                                {ticket.assigned_to_name || <span className="text-gray-400 italic">Unassigned</span>}
                                            </td>
                                            <td className="p-4 align-middle text-gray-500">
                                                {new Date(ticket.created_at).toLocaleDateString()}
                                            </td>

                                            <td className="p-4 align-middle flex items-center gap-3">
                                                <Link to={`/tickets/${ticket.id}`} className="text-sm font-medium text-blue-600 hover:underline">
                                                    View
                                                </Link>
                                                <Link to={`/tickets/${ticket.id}/edit`} className="text-sm font-medium text-blue-600 hover:underline">
                                                    Edit
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(ticket.id)}
                                                    className="text-sm font-medium text-red-600 hover:underline cursor-pointer"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                        <div className="flex items-center justify-end space-x-2 py-4 px-4 border-t">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handlePrevious}
                                disabled={currentPage === 1}
                            >
                                Previous
                            </Button>
                            <span className="text-sm text-gray-600">
                                Page {currentPage} of {totalPages}
                            </span>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleNext}
                                disabled={currentPage === totalPages}
                            >
                                Next
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div >
    );
};

export default TicketList;
