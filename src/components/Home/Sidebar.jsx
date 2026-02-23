import React, { useContext, useState } from 'react'
import { FaFireFlameCurved, FaHeart, FaMusic, FaTowerCell } from 'react-icons/fa6';
import { IoPersonCircleOutline } from "react-icons/io5";
import { Lia500Px } from 'react-icons/lia';

import { MdDashboard } from 'react-icons/md';
import { PiListDashesLight } from 'react-icons/pi';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
    



  return (
    <div
  className={`h-[calc(100vh-70px)] sticky top-[70px] ${
    collapsed ? "w-[5%]" : "w-[15%]"
  } bg-slate-600 px-4 py-8 shrink-0 transition-all duration-300`}
>
<button
  className="w-full bg-slate-700 py-2 px-2 hover:bg-blue-600 rounded-lg mb-4"
  onClick={() => setCollapsed(!collapsed)}
>
  {collapsed ? <PiListDashesLight  className='ml-1.5'/> : "Explore"}
</button>
    <ul className="flex  flex-col gap-2 mt-2">
       <li>
        <NavLink
          to="/" end
   
          className={(obj) => {
            let { isActive } = obj;
            return ` py-2 px-4 w-[100%] rounded-lg font-semibold  hover:bg-blue-800 flex items-center gap-2 text-lg ${
              isActive && "bg-blue-600",
              collapsed ? 'justify-center' : 'gap-2'

            }`;
          }}
           >
       <span><MdDashboard /></span>{!collapsed && <span>Home</span>}
        </NavLink>
        
      </li>
    <a href="#popular albums"
  className={`py-2 px-4 w-full rounded-lg font-semibold hover:bg-red-500 flex items-center text-lg transition-all duration-300 ${
    collapsed ? 'justify-center' : 'gap-2'
  }`}
>
       <span><FaFireFlameCurved /></span>{!collapsed && <span>Popular Albums</span>}
        
    </a>
    <a href="#only for you"
  className={`py-2 px-4 w-full rounded-lg font-semibold hover:bg-red-500 flex items-center text-lg transition-all duration-300 ${
    collapsed ? 'justify-center' : 'gap-2'
  }`}
>
       <span><FaHeart /></span>{!collapsed && <span>Only For You</span>}
        
        
      </a>
      <a href='#popular artists'
  className={`py-2 px-4 w-full rounded-lg font-semibold hover:bg-red-500 flex items-center text-lg transition-all duration-300 ${
    collapsed ? 'justify-center' : 'gap-2'
  }`}
>
       <span><IoPersonCircleOutline />
       </span>{!collapsed && <span>Popular Artists</span>}
        
        
      </a>
      <a href='#trending songs'
  className={`py-2 px-4 w-full rounded-lg font-semibold hover:bg-red-500 flex items-center text-lg transition-all duration-300 ${
    collapsed ? 'justify-center' : 'gap-2'
  }`}
>
       <span><FaMusic />
       </span>{!collapsed && <span>Trending Songs</span>}
       
        
      </a>
      <li
  className={`py-2 px-4 w-full rounded-lg font-semibold hover:bg-red-500 flex items-center text-lg transition-all duration-300 ${
    collapsed ? 'justify-center' : 'gap-2'
  }`}
>
       <span><FaTowerCell /></span>{!collapsed && <span>Radio Stations</span>}
        
        
      </li> 
     
     
      
    </ul>
  </div>
  )
}

export default Sidebar




  
   
 