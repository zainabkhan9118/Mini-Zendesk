import React, { useEffect, useState } from 'react';
import { getAgents, createAgentUser, deleteUsers } from '../../api/user';
import { UserPlus, Pencil, Trash2, Mail, ShieldCheck, X } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Spinner } from '../../components/ui/spinner';

const UserManagement = () => {
    const [agents, setAgents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        username: '', email: '', first_name: '', last_name: '', password: '', confirm_password: ''
    });

    const loadAgents = async () => {
        try {
            const data = await getAgents();
            // Handle pagination if results is present, otherwise use direct array
            setAgents(data.results || data);
        } catch (error) {
            console.error("Failed to fetch agents", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadAgents(); }, []);

    const handleDelete = async (userId) => {
        if (window.confirm("Are you sure? This will permanently remove this agent from the system.")) {
            try {
                await deleteUsers(userId);
                setAgents(agents.filter(a => a.id !== userId));
            } catch (error) {
                alert("Error deleting user. Ensure you have Admin permissions.");
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Note: createAgentUser should point to 'api.post("/users/", formData)' 
            // to ensure they are created as AGENTs by the ModelViewSet
            await createAgentUser(formData);
            setShowModal(false);
            loadAgents(); // Refresh list
            setFormData({ username: '', email: '', first_name: '', last_name: '', password: '', confirm_password: '' });
        } catch (error) {
            alert("Failed to create agent. Check if username/email already exists.");
        }
    };

    if (loading) return <div className="flex h-64 items-center justify-center"><Spinner /></div>;

    return (
        <div className="p-6 space-y-6 max-w-6xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
                    <p className="text-sm text-gray-500">Manage support staff and system agents</p>
                </div>
                <Button onClick={() => setShowModal(true)} className="gap-2 bg-blue-600 hover:bg-blue-700">
                    <UserPlus className="h-4 w-4" /> Add Agent
                </Button>
            </div>

            <Card className="overflow-hidden border-gray-200">
                <CardContent className="p-0">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase text-xs font-semibold">
                            <tr>
                                <th className="px-6 py-4">Agent Details</th>
                                <th className="px-6 py-4">Email Address</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {agents.map((agent) => (
                                <tr key={agent.id} className="hover:bg-blue-50/30 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-gray-900">{agent.first_name} {agent.last_name}</div>
                                        <div className="text-xs text-gray-400">@{agent.username}</div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        <div className="flex items-center gap-2"><Mail className="h-3 w-3" /> {agent.email}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
                                            <ShieldCheck className="h-3 w-3" /> {agent.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50" onClick={() => handleDelete(agent.id)}>
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </CardContent>
            </Card>

            {/* Add Agent Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-6 relative">
                        <button onClick={() => setShowModal(false)} className="absolute right-4 top-4 text-gray-400 hover:text-gray-600">
                            <X className="h-5 w-5" />
                        </button>
                        <h2 className="text-xl font-bold mb-4">Create New Agent</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="First Name" required className="w-full p-2 border rounded-md" 
                                    value={formData.first_name} onChange={e => setFormData({...formData, first_name: e.target.value})} />
                                <input type="text" placeholder="Last Name" required className="w-full p-2 border rounded-md" 
                                    value={formData.last_name} onChange={e => setFormData({...formData, last_name: e.target.value})} />
                            </div>
                            <input type="text" placeholder="Username" required className="w-full p-2 border rounded-md" 
                                value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} />
                            <input type="email" placeholder="Email" required className="w-full p-2 border rounded-md" 
                                value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                            <input type="password" placeholder="Password" required className="w-full p-2 border rounded-md" 
                                value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
                            <Button type="submit" className="w-full bg-blue-600">Create Account</Button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserManagement;