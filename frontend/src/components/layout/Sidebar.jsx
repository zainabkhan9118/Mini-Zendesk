import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Ticket, PlusCircle, Settings } from 'lucide-react';
import { cn } from '../../lib/utils'; // Assuming you have this utility

const Sidebar = () => {
    const navItems = [
        { name: 'Dashboard', path: '/tickets', icon: LayoutDashboard }, // Using /tickets as dashboard for now
        { name: 'My Tickets', path: '/tickets', icon: Ticket },
        // Add more items here based on roles later
    ];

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
                <p className="text-xs text-gray-500">v1.0.0</p>
            </div>
        </aside>
    );
};

export default Sidebar;
