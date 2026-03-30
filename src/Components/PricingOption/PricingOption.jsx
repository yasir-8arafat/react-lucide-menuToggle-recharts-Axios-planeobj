import React, { use } from 'react';
import PriceCard from './PriceCard/PriceCard';

const PricingOption = ({ pricePromise }) => {
    const priceArray = use(pricePromise);
    return (
        <div className='container mx-auto'>
            <h1 className='text-5xl text-center font-bold underline my-10'>Get Our Membership</h1>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 place-content-center gap-7'>
                {
                    priceArray.map(eachOption => <PriceCard key={eachOption.id} eachOption={eachOption}></PriceCard>)
                }
            </div>
        </div>
    );
};

export default PricingOption;