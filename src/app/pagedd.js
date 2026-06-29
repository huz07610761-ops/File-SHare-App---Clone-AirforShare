'use client'

import Link from "next/link";
import { useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import { RxCross1 } from "react-icons/rx";
import Navbar from "./Navbar/navbar";



function Home(){

    const [isOpen, setIsOpen] = useState(false);

    return(
    //     <nav className="bg-white shadow-md">
    //   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    //     <div className="flex justify-between items-center h-16">
    //       {/* Logo */}
    //       <div className="text-2xl font-bold text-blue-600">
    //         MyLogo
    //       </div>

    //       {/* Desktop Menu */}
    //       <div className="hidden md:flex items-center space-x-8">
    //         <a href="/" className="text-gray-700 hover:text-blue-600">
    //           Home
    //         </a>
    //         <Link href="/about" className="text-gray-700 hover:text-blue-600">
    //           About
    //         </Link>
    //         <Link href="/services" className="text-gray-700 hover:text-blue-600">
    //           Services
    //         </Link>
    //         <a href="/contact" className="text-gray-700 hover:text-blue-600">
    //           Contact
    //         </a>

    //         <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
    //           Login
    //         </button>
    //       </div>

    //       {/* Mobile Button */}
    //       <button
    //         className="md:hidden"
    //         onClick={() => setIsOpen(!isOpen)}
    //       >
    //         {isOpen ? <RxCross1 size={28} /> : <AiOutlineMenu size={28} />}
    //       </button>
    //     </div>

    //     {/* Mobile Menu */}
    //     {isOpen && (
    //       <div className="md:hidden pb-4">
    //         <a
    //           href="/"
    //           className="block py-2 text-gray-700 hover:text-blue-600"
    //         >
    //           Home
    //         </a>
    //         <a
    //           href="/about"
    //           className="block py-2 text-gray-700 hover:text-blue-600"
    //         >
    //           About
    //         </a>
    //         <a
    //           href="/services"
    //           className="block py-2 text-gray-700 hover:text-blue-600"
    //         >
    //           Services
    //         </a>
    //         <a
    //           href="/contact"
    //           className="block py-2 text-gray-700 hover:text-blue-600"
    //         >
    //           Contact
    //         </a>

    //         <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
    //           Login
    //         </button>
    //       </div>
    //     )}
    //   </div>
    // </nav>
    <Navbar/>
    )
}

export default Home