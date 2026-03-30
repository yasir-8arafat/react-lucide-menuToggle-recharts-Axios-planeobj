import { CircleCheckBig } from 'lucide-react';
import React from 'react';

const Feature = ({ eachfeature }) => {
    return (
        <p className='p-1 rounded-2xl bg-gray-200 mt-1 flex items-center gap-2'> <CircleCheckBig></CircleCheckBig> {eachfeature}</p>
    );
};

export default Feature;