import React from 'react'
import { ImProfile } from 'react-icons/im';

import { IoMdAlbums } from "react-icons/io";
import { MdDashboard } from 'react-icons/md';
import { PiMusicNotesPlusFill } from 'react-icons/pi';
import { NavLink } from 'react-router-dom';

const AdminSidebar = () => {
  return (
    <div className="h-[calc(100vh-70px)] sticky top-[70px] w-[20%] bg-slate-600 px-4 py-8 shrink-0">
          <ul>
            <li>
              <NavLink
                to="/admin" end
                className={(obj) => {
                  let { isActive } = obj;
                  return ` py-2 px-4 w-[100%] rounded-lg font-semibold  hover:bg-blue-800 flex items-center gap-2 text-lg ${
                    isActive && "bg-blue-600"
                  }`;
                }}
              >
               <span><MdDashboard /></span> <span>Dashboard</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/add-album"
                className={(obj) => {
                  let { isActive } = obj;
                  return ` py-2 px-4 w-[100%] rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-800 text-lg ${
                    isActive && "bg-blue-600"
                  }`;
                }}
              >
               <span><IoMdAlbums />
               </span> <span>Add Album</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/add-song"
                className={(obj) => {
                  let { isActive } = obj;
                  return ` py-2 px-4 w-[100%] rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-800 text-lg ${
                    isActive && "bg-blue-600"
                  }`;
                }}
              >
               <span><PiMusicNotesPlusFill />
               </span> <span>Add Song</span>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/add-artist"
                className={(obj) => {
                  let { isActive } = obj;
                  return ` py-2 px-4 w-[100%] rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-800 text-lg ${
                    isActive && "bg-blue-600"
                  }`;
                }}
              >
               <span><ImProfile />
               </span> <span>Add Artist</span>
              </NavLink>
            </li>
            
          </ul>
        </div>
  )
}

export default AdminSidebar