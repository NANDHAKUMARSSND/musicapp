import React from "react";
import { NavLink } from "react-router-dom";
import { MdAccountBox } from "react-icons/md";
import { AiFillPicture } from "react-icons/ai";
import { ImProfile } from "react-icons/im";
import { TbPasswordUser } from "react-icons/tb";
import { MdOutlineNoAccounts } from "react-icons/md";

const UserSidebar = () => {
  return (
    <div className="h-[100%] w-[20%] bg-slate-600 px-4 py-8 shrink-0">
      <ul>
        <li>
          <NavLink
            to="/user-profile" end
            className={(obj) => {
              let { isActive } = obj;
              return ` py-2 px-4 w-[100%] rounded-lg font-semibold  hover:bg-blue-800 flex items-center gap-2 text-lg ${
                isActive && "bg-blue-600"
              }`;
            }}
          >
           <span><MdAccountBox /></span> <span>My Account</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/user-profile/update-picture"
            className={(obj) => {
              let { isActive } = obj;
              return ` py-2 px-4 w-[100%] rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-800 text-lg ${
                isActive && "bg-blue-600"
              }`;
            }}
          >
           <span><AiFillPicture /></span> <span>Update Picture</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/user-profile/update-profile"
            className={(obj) => {
              let { isActive } = obj;
              return ` py-2 px-4 w-[100%] rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-800 text-lg ${
                isActive && "bg-blue-600"
              }`;
            }}
          >
          <span><ImProfile /></span>  <span>Update Profile</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/user-profile/update-password"
            className={(obj) => {
              let { isActive } = obj;
              return ` py-2 px-4 w-[100%] rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-800 text-lg ${
                isActive && "bg-blue-600"
              }`;
            }}
          >
            <span><TbPasswordUser /></span><span>Update Password</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/user-profile/delete-account"
            className={(obj) => {
              let { isActive } = obj;
              return ` py-2 px-4 w-[100%] rounded-lg font-semibold flex items-center gap-2 hover:bg-red-800 text-lg ${
                isActive && "bg-red-600"
              }`;
            }}
          >
            <span><MdOutlineNoAccounts /></span><span>Delete Account</span>
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default UserSidebar;
