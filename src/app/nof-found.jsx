import Link from 'next/link';
import React from 'react';
import { BiSolidErrorAlt } from "react-icons/bi";
const Error404 = () => {
    return (
        <div className='flex flex-col min-h-screen justify-center items-center'>
            <BiSolidErrorAlt size={100} className='text-primary'/>
            <h2 className='text-4xl font-bold'>Page not Found</h2>
            <Link href={'/'} className='btn'>Go to HOme</Link>
        </div>
    );
};

export default nof-found;