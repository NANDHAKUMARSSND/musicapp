import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContextAPI } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { __AUTH } from "../backend/FirebaseConfig";
import toast from "react-hot-toast";
import { UserContextAPI } from "../context/UserContext";
import Spinner from "../helpers/spinner";

const Menu = () => {
  let { authUser } = useContext(AuthContextAPI);
  let { userProfile, isLoading } = useContext(UserContextAPI);
  // console.log(userProfile);
  
  let navigate = useNavigate();
  const logout = async () => {
    try {
      await signOut(__AUTH);
      toast.success("Logged Out");
      navigate("/auth/Login");
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <aside>
      <ul className="flex gap-3 font-semibold items-center">
        <li>
          <NavLink
            to="/"
            className={(obj) => {
              let { isActive } = obj;
              return `px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-800 ${
                isActive && "bg-blue-600"
              } `;
            }}
          >
            Home
          </NavLink>
        </li>
        {userProfile?.role === "admin" &&  authUser &&(
          <li>
            <NavLink
              to="/admin"
              className={(obj) => {
                let { isActive } = obj;
                return `px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-800 ${
                  isActive && "bg-blue-600"
                } `;
              }}
            >
              Admin
            </NavLink>
          </li>
        )}
        {authUser ? (
          <>
            <li>
              <button
                className="px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-800 "
                onClick={logout}
              >
                Logout
              </button>
            </li>
            <li>
              <NavLink to="/user-profile">
                <img
                  src={authUser.photoURL}
                  className="h-[30px] w-[30px] rounded-full"
               
                />
              </NavLink>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink
                to="auth/Login"
                className={(obj) => {
                  let { isActive } = obj;
                  return `px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-800 ${
                    isActive && "bg-blue-600"
                  }`;
                }}
              >
                Login
              </NavLink>
            </li>
            <li>
              <NavLink
                to="auth/Register"
                className={(obj) => {
                  let { isActive } = obj;
                  return `px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-800 ${
                    isActive && "bg-blue-600"
                  }`;
                }}
              >
                Register
              </NavLink>
            </li>
          </>
        )}
      </ul>
      {isLoading && <Spinner />}
    </aside>
  );
};

export default Menu;
