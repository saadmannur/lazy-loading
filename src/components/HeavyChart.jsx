import React from 'react';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
    { month: "Jan", sales: 400, revenue: 240 },
    { month: "Feb", sales: 300, revenue: 139 },
    { month: "Mar", sales: 600, revenue: 380 },
    { month: "Apr", sales: 800, revenue: 490 },
    { month: "May", sales: 500, revenue: 380 },
    { month: "Jun", sales: 900, revenue: 430 },
];

const HeavyChart = () => {
    return (
        <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="revenue" stroke="#22c55e" strokeWidth={2} dot={false} />
            </LineChart>
        </ResponsiveContainer>
    );
};

export default HeavyChart;