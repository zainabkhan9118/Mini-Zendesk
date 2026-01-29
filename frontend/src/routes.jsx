import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import TicketList from './pages/TicketList';
import CreateTicket from './pages/CreateTicket';
import EditTicket from './pages/EditTicket';
import AdminDashboard from './pages/AdminDashboard';
import TicketDetail from './pages/TicketDetail';
import DashboardLayout from './components/layout/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';
import { Toaster } from './components/ui/sonner';
import UserManagement from './pages/admin/UserManagement';
import { useAuth } from './context/AuthContext';

const AppRoutes = () => {
    const {user} = useAuth();
    return (
        <>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />

                <Route element={<ProtectedRoute />}>
                    <Route element={<DashboardLayout />}>
                        <Route path="/tickets" element={<TicketList />} />
                        <Route path="/tickets/new" element={<CreateTicket />} />
                        <Route path="/tickets/:id" element={<TicketDetail />} />
                        <Route path="/tickets/:id/edit" element={<EditTicket />} />
                        <Route path="/admin" element={<AdminDashboard />} />
                        <Route path="admin/users" element={user?.role === 'ADMIN' ? (
                                <UserManagement />
                            ) : (
                                <Navigate to="/tickets" replace />
                            )} />
                        </Route>
                </Route>

                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
            <Toaster />
        </>
    );
};

export default AppRoutes;
