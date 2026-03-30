import React from 'react';
import Feature from './Feature';

const PriceCard = ({ eachOption }) => {
    return (
        <div className='shadow-sm rounded-xl p-4 space-y-5 flex flex-col'>
            <div className='flex items-center justify-between'>
                <h1 className='text-3xl '>{eachOption.name}</h1>
                <button className='btn btn-active'>{eachOption.price} USD.</button>
            </div>
            <div className='rounded-xl p-3 bg-gray-300 space-y-5 flex-1'>
                <p>{eachOption.description}</p>
                <div className='flex items-center justify-between'>
                    <button className='btn btn-active'>{eachOption.contractLength}</button>
                    <button className='btn btn-active'>{eachOption.billingPeriod}</button>
                </div>
                <div className='p-3 bg-amber-100 rounded-xl'>
                    {
                        eachOption.features.map((eachfeature, i) => <Feature key={i} eachfeature={eachfeature}></Feature>)
                    }
                </div>
            </div>
            <button className='btn w-full'>Subscribe Now</button>
        </div>
    );
};

export default PriceCard;