import React from 'react'
import { FaHome } from "react-icons/fa";
import { PiPottedPlantBold } from "react-icons/pi";
import { GiWheat } from "react-icons/gi";
import { FcPortraitMode } from "react-icons/fc";

const NavBar = () => {
  return (
    <div className='flex items-center justify-between text-[#114e06] sm:text-lg  p-7 border-b border-black top-0 left-0 right-0'>
      <h1 className='flex items-center gap-2 ml-1 sm:ml-0 font-extrabold tracking-wide'>
        <span className='flex items-center gap-2 ml-1 sm:ml-0 font-extrabold tracking-wide'><GiWheat />Farm Connect </span>
        </h1>
      <div className='flex items-center justify-center gap-4 font-bold'>

      <a className='flex items-center gap-1.5 text-[#111]' href="#">
  <FaHome />
  <span className='hidden sm:inline'>Home</span>
</a>
<a className='flex items-center gap-1.5 text-[#111]' href="#">
  <PiPottedPlantBold />
  <span className='hidden sm:inline'>AI Plant</span>
</a>


      </div>
     <a className='flex items-center gap-2 ml-2 sm:ml-6 font-extrabold tracking-wide' href="">
  <FcPortraitMode />
  <span className='hidden sm:inline'>Become a Host</span>
</a>

    </div>
  )
}

export default NavBar;
