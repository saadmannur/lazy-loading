'use client'
import dynamic from 'next/dynamic';
import React, { useState } from 'react';

// import HeavyChart from '@/components/HeavyChart';
const HeavyChart = dynamic(() => import(`@/components/HeavyChart`), {    //one components import
    loading: () => <p>Loading...</p>,
})

//multiple function or components import within a component
const BarChart = dynamic(() => import('@/components/Charts').then((mod) => mod.BarChart))
const LineChart = dynamic(() => import('@/components/Charts').then((mod) => mod.LineChart))
const PieChart = dynamic(() => import('@/components/Charts').then((mod) => mod.PieChart))

const Dashboard = () => {

    const [showChart, setShowChart] = useState(false)

    return (
        <div className='container mx-auto text-center p-10'>
            <h2 className='text-3xl font-bold text-center'>Dashboard</h2>
            <button onClick={() => setShowChart(!showChart)}>Show Chart</button>
            {
                showChart && <HeavyChart></HeavyChart>
            }

            <BarChart/>
            <LineChart/>
            <PieChart/>
            
        </div>
    );
};

export default Dashboard;