import React, { useEffect, useState } from 'react';
import { getTickets } from '../api/tickets';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Spinner } from '../components/ui/spinner';
import { BarChart, Users, Ticket, CheckCircle, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const StatCard = ({ title, value, icon, color }) => {
    const Icon = icon;
    return (
        <Card>
            <CardContent className="flex items-center p-6">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${color}`}>
                    <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">{title}</p>
                    <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
                </div>
            </CardContent>
        </Card>
    );
};

const AdminDashboard = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const {user} = useAuth();
    

    useEffect(() => {
        const fetchData = async () => {
            try {
                // In a real app we might have a dedicated /stats endpoint
                // For now, we fetch all tickets and calculate client-side
                const data = await getTickets();
                setTickets(data.results || []);
            } catch (error) {
                console.error("Failed to fetch admin data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="flex justify-center p-12"><Spinner size="lg" /></div>;

    const totalTickets = tickets.length;
    const openTickets = tickets.filter(t => t.status === 'OPEN' || t.status === 'NEW').length;
    const solvedTickets = tickets.filter(t => t.status === 'SOLVED' || t.status === 'CLOSED').length;
    const urgentTickets = tickets.filter(t => t.priority === 'URGENT').length;

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">
                {user?.role === 'ADMIN' ? 'Admin Dashboard' : 'Agent Dashboard'}
            </h2>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Total Tickets"
                    value={totalTickets}
                    icon={Ticket}
                    color="bg-blue-500"
                />
                <StatCard
                    title="Open Tickets"
                    value={openTickets}
                    icon={Clock}
                    color="bg-yellow-500"
                />
                <StatCard
                    title="Solved Tickets"
                    value={solvedTickets}
                    icon={CheckCircle}
                    color="bg-green-500"
                />
                <StatCard
                    title="Urgent Issues"
                    value={urgentTickets}
                    icon={BarChart}
                    color="bg-red-500"
                />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-500">Feature pending...</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Team Performance</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-500">Feature pending...</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default AdminDashboard;
