import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { __AUTH } from "../backend/FirebaseConfig";
import {  NavLink, useNavigate } from "react-router-dom";
import Spinner from "../helpers/spinner";

const Register = () => {
  let [togglePassword, setTogglePassword] = useState(false);
  let [toggleConfirmPassword, setToggleConfirmPassword] = useState(false);
  let [isLoading,setIsLoading]=useState(false);
  let [data,setData]=useState({
    username:"",
    email:"",
    password:"",
    confirmPassword:""
  })
let navigate=useNavigate()
let {username,email,password,confirmPassword}=data

let handleChange=(e)=>{
  let value=e.target.value
  let key=e.target.name
  setData({...data,[key]:value})
}



let handleSubmit=async (e)=>{
  e.preventDefault()
  // console.log(data);
  try{
    setIsLoading(true)
if(password!==confirmPassword){
toast.error("Confirm Password Does Not Match")
setData({...data,confirmPassword:""})}

else{
 let obj=await createUserWithEmailAndPassword(__AUTH,email,password)

 let {user}=obj
 console.log(user);
  await updateProfile(user,{
  displayName:username,
  photoURL:"https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"

})
 sendEmailVerification(user)
 toast("Verification Link Sent")
 toast.success("User Registered")
 navigate("/auth/login")
}
  }
  catch(error){

toast.error(error.message.slice(22,error.message.length-2))

  }
  finally{
    setIsLoading(false)
  }
  
}

  return (
    <section className="h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex justify-center items-center">
      <div className=" w-[30%] bg-slate-700 p-4 rounded-lg">
        <header>
          <h1 className="text-2xl text-center">Register</h1>
        </header>
        <main className="p-2">
          <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="Username" className="block font-medium">
                Username:
              </label>
              <input
                type="text"
                id="Username"
                placeholder="Enter Username"
                className="outline-none border-1 w-[100%] my-1 rounded-md pl-3 h-10" onChange={handleChange} name="username" value={username}
              />
            </div>
            <div>
              <label htmlFor="Email" className="block font-medium">
                Email:
              </label>
              <input
                type="email"
                id="Email"
                placeholder="Enter Email"
                className="outline-none border-1 w-[100%] my-1 rounded-md pl-3 h-10"
             onChange={handleChange} name="email"  value={email}/>
            </div>
            <div className="relative">
              <label htmlFor="Password" className="block font-medium">
                Password:
              </label>
              <input
                type={togglePassword ? "text" : "password"}
                id="Password"
                placeholder="Enter Password"
                className="outline-none border-1 w-[100%] my-1 rounded-md pl-3 h-10"
             onChange={handleChange} name="password" value={password}/>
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
            <div className="relative">
              <label htmlFor="Confirm Password" className="block font-medium">
                Confirm Password:
              </label>
              <input
                type={toggleConfirmPassword ? "text" : "password"}
                id="Confirm Password"
                placeholder="Enter Confirm Password"
                className="outline-none border-1 w-[100%] my-1 rounded-md pl-3 h-10" onChange={handleChange} name="confirmPassword" value={confirmPassword}
              />
              {toggleConfirmPassword ? (
                <FaEye
                  className="absolute top-10 right-3 cursor-pointer"
                  onClick={() => setToggleConfirmPassword(!toggleConfirmPassword)}
                />
              ) : (
                <FaEyeSlash
                  className="absolute top-10 right-3 cursor-pointer"
                  onClick={() => setToggleConfirmPassword(!toggleConfirmPassword)}
                />
              )}
            </div>
            <div>
              <button className="w-[100%]  bg-blue-600 rounded-lg font-semibold p-2 my-1 cursor-pointer hover:bg-blue-800 ">
                Register
              </button>
            </div>
            <div className="mt-2 text-center">
              <span className="text-blue-500">Already have an Account?</span>
              <NavLink to="/auth/login" className="pl-2 text-gray-400">Login</NavLink>
            </div>
          </form>
        </main>
      </div>
      {isLoading && <Spinner/>}
    </section>
  );
};

export default Register;
