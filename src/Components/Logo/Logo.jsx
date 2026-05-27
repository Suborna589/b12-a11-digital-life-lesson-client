import React from 'react';
// import LogoMint from "../../assets/mintLogo"
import LogoMint from '../../assets/mintLogo.avif'

const Logo = () => {
    return (
        <div className='flex items-center gap-2 mb-3'>
            <img src={LogoMint} alt="" className='w-14 h-14 rounded-2xl' />
              <h2 className="text-2xl font-bold tracking-wide">
              <span className='text-primary'> Grow</span><span className='text-secondary'>Mint</span>
            </h2>
            
        </div>
    );
};

export default Logo;