import React from 'react';
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';

const resultData = [
    {
        "id": 1,
        "name": "John Doe",
        "physics": 85,
        "mathematics": 92,
        "chemistry": 78,
        "biology": 88,
        "computerScience": 95
    },
    {
        "id": 2,
        "name": "Jane Smith",
        "physics": 91,
        "mathematics": 88,
        "chemistry": 94,
        "biology": 90,
        "computerScience": 87
    },
    {
        "id": 3,
        "name": "Mike Johnson",
        "physics": 76,
        "mathematics": 81,
        "chemistry": 72,
        "biology": 79,
        "computerScience": 84
    },
    {
        "id": 4,
        "name": "Emily Brown",
        "physics": 94,
        "mathematics": 96,
        "chemistry": 91,
        "biology": 93,
        "computerScience": 98
    },
    {
        "id": 5,
        "name": "Chris Wilson",
        "physics": 68,
        "mathematics": 75,
        "chemistry": 70,
        "biology": 72,
        "computerScience": 80
    }
]

const ResultArea = () => {
    return (
        <div className='flex justify-center'>
            <AreaChart data={resultData} style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618, }}>
                <CartesianGrid></CartesianGrid>
                <XAxis dataKey={'name'}></XAxis>
                <YAxis></YAxis>
                <Tooltip></Tooltip>
                <Area type={'monotone'} dataKey={'physics'} stroke='yellow'></Area>
                <Area type={'monotone'} dataKey={'mathematics'}></Area>
            </AreaChart>
        </div>
    );
};

export default ResultArea;