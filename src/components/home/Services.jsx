import React from 'react';
import services from '@/data/services.json'
import ProductCard from '../cards/ProductCard';
import { getService } from '@/actions/server/service';

const Services = async() => {
    const services = await getService() ;
    return (
        <div>
            <h2 className='text-center text-4xl font-bold mb-10'>Our Services</h2>
            <div className='grid md:grid-cols-3 gap-5'>
                {
                    services.map(service=> <ProductCard key={service.title} services={service} ></ProductCard>)
                }
            </div>
        </div>
    );
};

export default Services;