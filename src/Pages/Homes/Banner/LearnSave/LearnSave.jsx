import React from 'react';
import { BiBullseye, BiSolidBullseye } from 'react-icons/bi';
import { FaBookOpenReader, FaUserGroup } from 'react-icons/fa6';
import { GoStarFill } from 'react-icons/go';

const LearnSave = () => {
    return (
        <div>
            <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 my-8'>

               <div className='bg-primary/5 flex items-center gap-5  w-72 h-38 rounded-2xl py-8'>
                <div className='bg-purple-200/50 w-12 h-12 rounded-full ml-3 '> 
                    <FaBookOpenReader className='text-xl ml-3.5 mt-3 text-secondary '/>

                </div>
                <div className='py-3'>
                    <h2 className='text-xl font-bold'>Practical Lessons</h2>
                    <p className='text-sm '>Real-world lessons you can <br /> apply in daily life</p>
                </div>

               </div>
               <div className='bg-primary/5 flex items-center gap-5  w-72 h-38 rounded-2xl py-8'>
                <div className='bg-sky-200/30 w-12 h-12 rounded-full ml-3 '> 
                    <FaUserGroup className='text-xl ml-3.5 mt-3 text-secondary '/>

                </div>
                <div className='py-3'>
                    <h2 className='text-xl font-bold'>Expert Insights</h2>
                    <p className='text-sm '>Learn from experiences<br /> and proven wisdom</p>
                </div>

               </div>
               <div className='bg-primary/5 flex items-center gap-5  w-72 h-38 rounded-2xl py-8'>
                <div className='bg-green-200/50 w-12 h-12 rounded-full ml-3 '> 
                    <BiBullseye className='text-2xl ml-3 mt-3 text-secondary '/>

                </div>
                <div className='py-3'>
                    <h2 className='text-xl font-bold'>Personal Growth</h2>
                    <p>develop mindset, habit <br /> and life skill</p>
                </div>

               </div>
               <div className='bg-primary/5 flex items-center gap-5  w-72 h-38 rounded-2xl py-8'>
                <div className='bg-primary/10  w-12 h-12 rounded-full ml-3 '> 
                   <GoStarFill className='text-2xl ml-3 mt-3 text-secondary '/>

                </div>
                <div className='py-3'>
                    <h2 className='text-xl font-bold'>Meaningful Life</h2>
                    <p>Life with purpose, balance  <br /> and fulfillment</p>
                </div>

               </div>

            </div>
            
        </div>
    );
};

export default LearnSave;