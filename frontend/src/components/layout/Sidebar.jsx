import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
    LayoutDashboard, 
    Ticket, 
    PlusCircle, 
    Users, // Add this
    Settings 
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
    const { user } = useAuth();
    
    // Logic for role-based links
    const navItems = [];

    // All staff (Agents/Admins) see Dashboard and All Tickets
    if (user?.role === 'AGENT' || user?.role === 'ADMIN') {
        navItems.push(
            { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
            { name: 'All Tickets', path: '/tickets', icon: Ticket }
        );
    }

    // ONLY Admins see User Management
    if (user?.role === 'ADMIN') {
        navItems.push(
            { name: 'Manage Agents', path: '/admin/users', icon: Users }
        );
    }

    // ONLY Requesters see Create Ticket
    if (user?.role === 'REQUESTER') {
        navItems.push(
            { name: 'My Tickets', path: '/tickets', icon: Ticket },
            { name: 'Create Ticket', path: '/tickets/new', icon: PlusCircle }
        );
    }

    return (
        <aside className="hidden w-64 flex-col border-r border-gray-200 bg-white md:flex">
            <div className="flex h-16 items-center border-b border-gray-200 px-6">
                <span className="text-lg font-bold text-blue-600">Mini Zendesk</span>
            </div>
            <nav className="flex-1 space-y-1 p-4">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        
                        end 
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-blue-50 text-blue-700"
                                    : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                            )
                        }
                    >
                        <item.icon className="h-4 w-4" />
                        {item.name}
                    </NavLink>
                ))}
            </nav>
            <div className="border-t border-gray-200 p-4">
                <p className="text-xs text-gray-500">Logged in as: <span className="font-bold uppercase">{user?.role}</span></p>
            </div>
        </aside>
    );
};

export default Sidebar;