import React, { useContext } from 'react'
import { useState } from 'react'
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { NavLink, useNavigate } from 'react-router-dom';
import Spinner from '../helpers/spinner';
import { sendEmailVerification, signInWithEmailAndPassword } from 'firebase/auth';
import { __AUTH } from '../backend/FirebaseConfig';
import toast from 'react-hot-toast';
import { AuthContextAPI } from '../context/AuthContext';


const Login = () => {
  let [data,setData]=useState({
    email:"",
    password:""
  })

  let{email,password}=data
  let [togglePassword, setTogglePassword] = useState(false);
  let [isLoading,setIsLoading]=useState(false);
  let navigate=useNavigate()
  let {setAuthUser}=useContext(AuthContextAPI)

  const handleSubmit= async(e)=>{
    e.preventDefault()
    try{
      setIsLoading(true)
      let obj=await signInWithEmailAndPassword(__AUTH,email,password)
      console.log(obj);
      let {user}=obj
      console.log(user);
     
      if(user.emailVerified===true){
        toast.success("Login successful")
        setAuthUser(user)
        navigate("/")
      }
      else{
        toast.error("Verify Your Email")
        sendEmailVerification(user)
      }
      

    }
    catch(error){
      toast.error(error.message)
    }
    finally{
      setIsLoading(false)
    }
    
  }

  const handleChange=(e)=>{
    let value=e.target.value
  let key=e.target.name
  setData({...data,[key]:value})
  }

  return (
    <section className="h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex justify-center items-center">
    <div className=" w-[30%] bg-slate-700 p-4 rounded-lg">
      <header>
        <h1 className="text-2xl text-center">Login</h1>
      </header>
      <main className="p-2">
        <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
          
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
          
          <div>
            <button className="w-[100%]  bg-blue-600 rounded-lg font-semibold p-2 my-1 cursor-pointer hover:bg-blue-800 ">
              Login
            </button>
          </div>
          <div className="mt-2 text-center">
            <span className="text-blue-500">Don't have an Account?</span>
            <NavLink to="/auth/Register" className="pl-2 text-gray-400">Register</NavLink>
          </div>
          <div className="mt-1 text-center">
            
            <NavLink to="/auth/forget-password" className=" text-blue-600">Forget Password?</NavLink>
          </div>
        </form>
      </main>
    </div>
    {isLoading && <Spinner/>}
  </section>
  )
}

export default Login