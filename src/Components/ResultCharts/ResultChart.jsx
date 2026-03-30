import React from 'react';
import { Bar, CartesianGrid, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';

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

const ResultChart = () => {
    return (
        <div className='flex justify-center'>
            <LineChart width={800} height={500} data={resultData}>
                <CartesianGrid />
                <Line type={'monotone'} dataKey={'chemistry'} stroke='red'></Line>
                <Line dataKey={'physics'} stroke='yellow'></Line>
                <Line type={'monotone'} dataKey="mathematics"></Line>
                <XAxis dataKey={'name'}></XAxis>
                <YAxis></YAxis>
                <Legend></Legend>
                <Tooltip></Tooltip>
            </LineChart>
        </div>
    );
};

export default ResultChart;