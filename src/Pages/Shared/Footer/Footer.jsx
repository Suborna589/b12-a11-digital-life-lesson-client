import React from 'react';
import Logo from '../../../Components/Logo/Logo'; 
import { FaFacebook, FaLinkedin, FaSquareInstagram } from 'react-icons/fa6';
import { BsTwitterX } from 'react-icons/bs';


const Footer = () => {
    return (
        <div>
            <footer className="bg-secondary/60 text-white border-t border-white/10">
  <div className="max-w-7xl mx-auto px-6 py-16">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
     
      <div>
      
      
      
        <Logo></Logo>
       
       
         
       

        <p className="text-black leading-7 text-sm">
          GrowMint helps people preserve meaningful life lessons,
          discover wisdom from others, and grow through shared
          experiences.
        </p>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-5">Quick Links</h3>

        <ul className="space-y-3 text-black">
          <li>
            <a
              href="/"
              className="hover:text-violet-400 transition duration-300"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="/public-lessons"
              className="hover:text-violet-400 transition duration-300"
            >
              Public Lessons
            </a>
          </li>

          <li>
            <a
              href="/dashboard"
              className="hover:text-violet-400 transition duration-300"
            >
              Dashboard
            </a>
          </li>

          <li>
            <a
              href="/pricing"
              className="hover:text-violet-400 transition duration-300"
            >
              Premium Plan
            </a>
          </li>
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-5">Contact</h3>

        <div className="space-y-4 text-black text-sm">
          <p> Dhaka, Bangladesh</p>
          <p>support@growmint.com</p>
          <p> +880 1234-567890</p>
        </div>
      </div>

     
      <div>
        <h3 className="text-lg font-semibold mb-5">
          Join Our Newsletter
        </h3>

        <p className="text-black text-sm mb-5 leading-6">
          Get weekly life wisdom, motivation, and growth insights.
        </p>

        <div className="flex items-center bg-white/5 border border-white/10 rounded-xl overflow-hidden">
          <input
            type="email"
            placeholder="Enter your email"
            className="bg-transparent px-4 py-3 w-full outline-none text-sm"
          />

          <button className="bg-primary px-5 py-3 font-medium hover:opacity-90 transition">
            Join
          </button>
        </div>
      </div>
    </div>

   
    <div className="border-t border-white/10 mt-14  pt-6 flex flex-col md:flex-row items-center justify-between w-[1250px]  gap-4">
      <p className="text-white text-sm">
        © 2026 GrowMint. All rights reserved.
      </p>

      
      <div className="flex items-center gap-4 text-xl">
        <a
          href="#"
          className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-violet-600 transition"
        >
          <FaFacebook />
        </a>

        <a
          href="#"
          className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-violet-600 transition"
        >
         <FaSquareInstagram />
        </a>

        <a
          href="#"
          className="w-10 h-10 rounded-full  bg-primary flex items-center justify-center hover:bg-violet-600 transition"
        >
          <FaLinkedin />
        </a>

        <a
          href="#"
          className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-violet-600 transition"
        >
         <BsTwitterX />
        </a>
      </div>
    </div>
  </div>
</footer>
            
        </div>
    );
};

export default Footer;