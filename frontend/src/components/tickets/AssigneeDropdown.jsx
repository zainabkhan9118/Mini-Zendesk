import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { patchTicket } from '../../api/tickets';
import { getAgents } from '../../api/user';
import { Label } from '../ui/label';

const AssigneeDropdown = ({ ticketId, currentAssigneeId, userRole }) => {
    const [agents, setAgents] = useState([]);
    const [selectedAgent, setSelectedAgent] = useState(currentAssigneeId || "");
    const [isUpdating, setIsUpdating] = useState(false);

    // Only Agents and Admins should even attempt to fetch the agent list 
    useEffect(() => {
        if (['AGENT', 'ADMIN'].includes(userRole)) {
            const fetchAgents = async () => {
                try {
                    // Use the helper function here
                    const data = await getAgents(); 
                    // Handle both paginated results and plain arrays
                    setAgents(data.results || data);
                } catch (err) {
                    console.error("Failed to fetch agents", err);
                }
            };
            fetchAgents();
        }
    }, [userRole]);

    const handleAssign = async (agentId) => {
        setIsUpdating(true);
        try {
            await patchTicket(ticketId, { assigned_to: agentId || null }); 
            setSelectedAgent(agentId);
            toast.success("Assignee updated successfully!");
        } catch (err) {
            toast.error("Failed to update assignee.");
            console.error(err);
        } finally {
            setIsUpdating(false);
        }
    };

    //  Requesters should not see this dropdown 
    if (!['AGENT', 'ADMIN'].includes(userRole)) return null;

    return (
        <div className="space-y-2">
            <Label htmlFor="assignee">Assign To</Label>
            <select
                id="assignee"
                className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-blue-600 disabled:opacity-50"
                value={selectedAgent}
                onChange={(e) => handleAssign(e.target.value)}
                disabled={isUpdating}
            >
                <option value="">Unassigned</option>
                {agents.map((agent) => (
                    <option key={agent.id} value={agent.id}>
                        {agent.username}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default AssigneeDropdown;