import React from 'react';
import Logo from '../../../Components/Logo/Logo';
import { Outlet } from 'react-router';


const AuthLayout = () => {
    return (
        <div className='max-w-7xl mx-auto'>
            <Logo></Logo>
            <div className=''>
               <div>
                 <Outlet></Outlet>
               </div>
               <div>
              

               </div>
            </div>
            
        </div>
    );
};

export default AuthLayout;