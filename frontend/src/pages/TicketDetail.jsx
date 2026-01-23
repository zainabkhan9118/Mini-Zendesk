import React from 'react';
import { useParams } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';

const TicketDetail = () => {
    const { id } = useParams();
    return (
        <div className="p-8">
            <Card>
                <CardHeader>
                    <CardTitle>Ticket #{id}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Ticket details (Placeholder).</p>
                </CardContent>
            </Card>
        </div>
    );
};

export default TicketDetail;
