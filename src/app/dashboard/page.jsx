'use client'
import dynamic from 'next/dynamic';
import React, { useState } from 'react';
// import HeavyChart from '@/components/HeavyChart';
const HeavyChart = dynamic(() => import(`@/components/HeavyChart`), {
    loading: () => <p>Loading...</p>,
})

const Dashboard = () => {

    const [showChart, setShowChart] = useState(false)

    return (
        <div className='container mx-auto text-center p-10'>
            <h2 className='text-3xl font-bold text-center'>Dashboard</h2>
            <button onClick={() => setShowChart(!showChart)}>Show Chart</button>
            {
                showChart && <HeavyChart></HeavyChart>
            }
            
        </div>
    );
};

export default Dashboard;