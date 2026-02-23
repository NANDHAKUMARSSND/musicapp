import React, { useState } from "react";
import Spinner from "../helpers/spinner";
import { NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { sendPasswordResetEmail } from "firebase/auth";
import { __AUTH } from "../backend/FirebaseConfig";

const ForgetPassword = () => {
  let [email, setEmail] = useState("");
  let [isLoading, setIsLoading] = useState(false);
  let navigate=useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        setIsLoading(true)
        await sendPasswordResetEmail(__AUTH,email)
        toast.success("Reset link sent to email")
        navigate("/auth/login")
    } catch (error) {
        toast.error(error.message)
    }finally{
      setIsLoading(false)
    }
  };

  const handleChange = (e) => {
    setEmail(e.target.value);
  };
  return (
    <section className="flex justify-center items-center h-[calc(100vh-70px)] w-[100%] bg-slate-900 ">
      <div className="w-[30%] bg-slate-700 p-4 rounded-lg">
        <header>
          <h1 className="text-center text-2xl ">Reset Password</h1>
        </header>
        <main className="p-2 ">
          <form
            action=""
            className="flex flex-col gap-2"
            onSubmit={handleSubmit}
          >
            <div>
              <label htmlFor="email" className="block text-md">
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter the email"
                className="outline-none border-1 w-[100%] rounded-lg py-1 my-1 pl-2 h-10"
                onChange={handleChange}
                name="email"
                value={email}
              />
            </div>

            <div>
              <button className="py-2 bg-blue-600 w-[100%] rounded-lg font-semibold mt-2 cursor-pointer hover:bg-blue-800">
                Reset Password
              </button>
            </div>
            <div className="mt-2 text-center ">
              <NavLink
                to="/auth/login"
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

export default ForgetPassword;