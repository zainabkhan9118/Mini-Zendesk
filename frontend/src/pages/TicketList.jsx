import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';

const TicketList = () => {
    return (
        <div className="p-8">
            <Card>
                <CardHeader>
                    <CardTitle>My Tickets</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>No tickets found (Placeholder).</p>
                </CardContent>
            </Card>
        </div>
    );
};

export default TicketList;
