import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css"; 
import { Carousel } from 'react-responsive-carousel';
import bannerImg1 from '../../../assets/bannerImg1.avif'
import bannerImg2 from '../../../assets/bannerImg2.webp'
import bannerImg3 from '../../../assets/bannerImg3.jpg'
import bannerImg4 from '../../../assets/bannerImg4.avif'
import bannerImg5 from '../../../assets/bannerImg5.jpg'
import bannerImg6 from '../../../assets/bannerImg6.avif'

const Banner = () => {
    return (
        <div className='rounded-xl '>
            <Carousel  axis={'vertical'} autoPlay={true} transitionTime={1000} interval={2000}   infiniteLoop
               className='bg-secondary rounded-2xl' >
                <div className='h-[630px] object-cover relative '>
                    <img src={bannerImg1} className='object-cover bg-primary  ' />
                    <div className='absolute inset-0 ml-16 '><h1 className='text-white text-5xl font-bold text-left ml-16 mt-42'>Start Your <span className='text-primary font-extrabold'>Journey</span></h1>
                    <p className=" my-5 text-white text-3xl text-left ml-16  ">
                     Begin your learning path with powerful digital  <br />life lessons designed for your growth.
                        </p>
                         <div className="flex gap-4 ml-16 my-12">
                            <button className="px-6 py-3 bg-primary rounded-full hover:bg-primary text-white font-bold">
                                Get Started
                            </button>
                            <button className="px-6 py-3 text-white border border-secondary rounded-full hover:bg-white hover:text-black">
                                Learn More
                            </button>
                        </div>
                    </div>
                      <div className="absolute inset-0 bg-secondary/15"></div>
                      
                  
                </div>
                <div className='h-[630px] object-cover'>
                    <img src={bannerImg2} className='object-cover  ' />
                         <div className='absolute inset-0 ml-16 '><h1 className='text-white text-5xl font-bold text-left ml-16 mt-42'>Start Your <span className='text-primary font-extrabold'>Journey</span></h1>
                    <p className=" my-5 text-white text-3xl text-left ml-16  ">
                     Begin your learning path with powerful digital  <br />life lessons designed for your growth.
                        </p>
                         <div className="flex gap-4 ml-16 my-12">
                            <button className="px-6 py-3 bg-primary rounded-full hover:bg-primary text-white font-bold">
                                Get Started
                            </button>
                            <button className="px-6 py-3 text-white border border-white rounded-full hover:bg-white hover:text-black">
                                Learn More
                            </button>
                        </div>
                    </div>
                      <div className="absolute inset-0 bg-secondary/15"></div>
                   
                </div>
                <div className='h-[630px] object-cover'>
                    <img src={bannerImg3} className='object-cover'/>
                         <div className='absolute inset-0 ml-16 '><h1 className='text-white text-5xl font-bold text-left ml-16 mt-42'>Start Your <span className='text-primary font-extrabold'>Journey</span></h1>
                    <p className=" my-5 text-white text-3xl text-left ml-16  ">
                     Begin your learning path with powerful digital  <br />life lessons designed for your growth.
                        </p>
                         <div className="flex gap-4 ml-16 my-12">
                            <button className="px-6 py-3 bg-primary rounded-full hover:bg-primary text-white font-bold">
                                Get Started
                            </button>
                            <button className="px-6 py-3 text-white border border-white rounded-full hover:bg-white hover:text-black">
                                Learn More
                            </button>
                        </div>
                    </div>
                      <div className="absolute inset-0 bg-secondary/15"></div>
                   
                </div>
                <div  className='h-[630px] object-cover'>
                    <img src={bannerImg4} className='object-cover ' />
                         <div className='absolute inset-0 ml-16 '><h1 className='text-white text-5xl font-bold text-left ml-16 mt-42'>Start Your <span className='text-primary font-extrabold'>Journey</span></h1>
                    <p className=" my-5 text-white text-3xl text-left ml-16  ">
                     Begin your learning path with powerful digital  <br />life lessons designed for your growth.
                        </p>
                         <div className="flex gap-4 ml-16 my-12">
                            <button className="px-6 py-3 bg-primary rounded-full hover:bg-primary text-white font-bold">
                                Get Started
                            </button>
                            <button className="px-6 py-3 text-white border border-secondary rounded-full hover:bg-white hover:text-black">
                                Learn More
                            </button>
                        </div>
                    </div>
                      <div className="absolute inset-0 bg-secondary/15"></div>
                   
                </div>
                <div className='h-[630px] object-cover'>
                    <img src={bannerImg5} className='object-cover ' />
                         <div className='absolute inset-0 ml-16 '><h1 className='text-white text-5xl font-bold text-left ml-16 mt-42'>Start Your <span className='text-primary font-extrabold'>Journey</span></h1>
                    <p className=" my-5 text-white text-3xl text-left ml-16  ">
                     Begin your learning path with powerful digital  <br />life lessons designed for your growth.
                        </p>
                         <div className="flex gap-4 ml-16 my-12">
                            <button className="px-6 py-3 bg-primary rounded-full hover:bg-primary text-white font-bold">
                                Get Started
                            </button>
                            <button className="px-6 py-3 text-white border border-white rounded-full hover:bg-white hover:text-black">
                                Learn More
                            </button>
                        </div>
                    </div>
                      <div className="absolute inset-0 bg-secondary/15"></div>
                   
                </div>
                <div className='h-[630px] object-cover'>
                    <img src={bannerImg6} className='object-cover bg-primary/50'   />
                         <div className='absolute inset-0 ml-16 '><h1 className='text-white text-5xl font-bold text-left ml-16 mt-42'>Start Your <span className='text-primary font-extrabold'>Journey</span></h1>
                    <p className=" my-5 text-white text-3xl text-left ml-16  ">
                     Begin your learning path with powerful digital  <br />life lessons designed for your growth.
                        </p>
                         <div className="flex gap-4 ml-16 my-12">
                            <button className="px-6 py-3 bg-primary rounded-full hover:bg-primary text-white font-bold">
                                Get Started
                            </button>
                            <button className="px-6 py-3 text-white border border-white rounded-full hover:bg-white hover:text-black">
                                Learn More
                            </button>
                        </div>
                    </div>
                      <div className="absolute inset-0 bg-secondary/15"></div>
                   
                </div>
            </Carousel>
            
        </div>
    );
};

export default Banner;