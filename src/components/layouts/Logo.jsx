import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Logo = () => {
    return (
        <div>
            <Link href={"/"}>
            <Image alt='logo-care-xyz' src={"/assets/SmallSquareLogoJpg-removebg-preview.png"} width={90} height={100}/>
            </Link>
        </div>
    );
};

export default Logo;