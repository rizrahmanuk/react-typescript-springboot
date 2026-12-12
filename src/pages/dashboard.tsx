import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
    const navigate = useNavigate();

    useEffect(() => {
        const isAuthenticated = true; // Assume user is not authenticated

        if (!isAuthenticated) {
            navigate('dashboard', { replace: true });
        }
    }, [navigate]);

    return <div>Welcome to your Dashboard</div>;
}

export default Dashboard;