import React from 'react'
import { Navbarlist } from '../constants/Listdata'
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'


const Navbar = () => {
  return (
    <header className="fixed w-full px-4 md:px-10 py-3 z-50 flex items-center justify-between">
       {/* name and Logo */}
        <div className="flex gap-4 items-center">
           <div className="flex items-center justify-center rounded-lg bg-gradient-to-r from-gray-100 to-gray-500 px-2.5 py-0.5">
            <h1 className="cursor-none text-violet-700 font-bold text-base md:text-xl ">V</h1>
           </div>
           <h1 className="text-white uppercase font-semibold text-lg md:text-2xl">Vasanth.J</h1>
        </div>
        {/* nav bar Links */}
        <nav className="md:flex hidden space-x-5" >
            {Navbarlist.map((items,index)=>(
                <a className="hover:text-violet-700 font-semibold text-lg" key={index} href={items.link}>{items.name}</a>
            ))

            }  
        </nav>
        <div className="md:flex hidden  space-x-4 items-center">
             <a href='#' className="hover:text-violet-700">
                <FaGithub  size={25}/>
             </a>
             <a href='#' className="hover:text-violet-700">
                <FaInstagram size={25}/>
             </a>
             <a href='#' className="hover:text-violet-700">
                <FaLinkedin size={25}/>
             </a>
             <button className="bg-gradient-to-r from-gray-100 to-gray-400 text-violet-800 px-2 rounded-lg py-1 hover:text-white font-bold text-base hover:from-violet-400 hover:to-violet-700">
                Hire Me
             </button>
        </div>
    </header>
  )
}

export default Navbar
