import React, { useContext, useState } from "react";
import Spinner from "../../helpers/spinner";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { updatePassword } from "firebase/auth";
import { __AUTH } from "../../backend/FirebaseConfig";
import { AuthContextAPI } from "../../context/AuthContext";

const UpdatePassword = () => {
  let [newPassword, setNewPassword] = useState("");
  let [togglePassword, setTogglePassword] = useState(false);
  let { authUser } = useContext(AuthContextAPI);
  let [isLoading, setIsLoading] = useState(false);
  let navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      await updatePassword(authUser, newPassword);
      toast.success("Password Updated Successfully");
      navigate("/user-profile");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setNewPassword(e.target.value);
  };
  return (
    <section className="flex justify-center items-center h-[calc(100vh-70px)] w-[100%] bg-slate-900 ">
      <div className="w-[30%] bg-slate-700 p-4 rounded-lg">
        <header>
          <h1 className="text-center text-2xl ">Update Password</h1>
        </header>
        <main className="p-2 ">
          <form
            action=""
            className="flex flex-col gap-2"
            onSubmit={handleSubmit}
          >
            <div className="relative">
              <label htmlFor="newpassword" className="block text-md">
                New Password:
              </label>

              <input
                type={togglePassword ? "text" : "password"}
                id="Password"
                placeholder="Enter Password"
                className="outline-none border-1 w-[100%] my-1 rounded-md pl-3 h-10 "
                onChange={handleChange}
                name="newPassword"
                value={newPassword}
              />
              {togglePassword ? (
                <FaEye
                  className="absolute top-10 right-3 cursor-pointer"
                  onClick={() => setTogglePassword(!togglePassword)}
                />
              ) : (
                <FaEyeSlash
                  className="absolute top-10 right-3 cursor-pointer"
                  onClick={() => setTogglePassword(!togglePassword)}
                />
              )}
            </div>

            <div>
              <button className="py-2 bg-blue-600 w-[100%] rounded-lg font-semibold mt-2 cursor-pointer hover:bg-blue-800">
                Update Password
              </button>
            </div>
            <div className="mt-2 text-center ">
              <NavLink
                to="/user-profile"
                className="w-[100%] block py-2 rounded-md font-semibold bg-red-600 hover:bg-red-800"
              >
                Cancel
              </NavLink>
            </div>
          </form>
        </main>
      </div>
      {isLoading && <Spinner />}
    </section>
  );
};

export default UpdatePassword;
