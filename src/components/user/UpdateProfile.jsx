import React, { useContext, useState } from "react";
import { AuthContextAPI } from "../../context/AuthContext";
import { doc, setDoc } from "firebase/firestore";
import { __DB } from "../../backend/FirebaseConfig";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Spinner from "../../helpers/spinner";
import { UserContextAPI } from "../../context/UserContext";

const UpdateProfile = () => {
  let {authUser}=useContext(AuthContextAPI)
 let [isLoading,setIsLoading]=useState(false)
 let navigate=useNavigate()
 let {userProfile}=useContext(UserContextAPI)
  let [data, setData] = useState({
    phoneNo: userProfile?.phoneNumber,
    dob: userProfile?.dateOfBirth ,
    language: userProfile?.language ,
    gender: userProfile?.gender ,
    address: userProfile?.address ,
  });
  let { phoneNo, dob, language, gender, address } = data;
  let handleChange = (e) => {
    let key = e.target.name;
    let value = e.target.value;
    setData({ ...data, [key]: value });
  };

  let handleSubmit = async(e) => {
    e.preventDefault();
    let{displayName,email,photoURL,uid}=authUser
    let payload={
      name:displayName,
      email:email,
      photo:photoURL,
      id:uid,
      phoneNumber:phoneNo,
      dateOfBirth:dob,
      gender:gender,
      language:language,
      address:address,
      role:"user"
    }
    console.log(payload);
    
 try{
  setIsLoading(true)
 let user_collection= doc(__DB,"user_profile",uid)
 await setDoc(user_collection,payload)
 toast.success("Details Added")
 navigate("/user-profile")
 }catch (error){
toast.error(error.message)
 }
 finally{
  setIsLoading(false)
 }
    
  };

  return (
    <section className="h-[100%] w-[100%] flex justify-center items-center">
      <article className="min-h-[400px] w-[60%] bg-slate-900 rounded-xl p-4">
        <h2 className="text-center text-2xl">Upload Profile Data</h2>
        <form className="mt-8 flex flex-col gap-4" onSubmit={handleSubmit}>
          <article className="flex gap-5 ">
            <div className="flex flex-col gap-2 w-[48%]">
              <label htmlFor="phoneNo" className="block text-[18px]">
                Phone Number:
              </label>
              <input
                type="tel"
                id="phoneNo"
                placeholder="Enter Phone Number"
                className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                onChange={handleChange}
                name="phoneNo"
                value={phoneNo}
              />
            </div>
            <div className="flex flex-col gap-2 w-[48%]">
              <label htmlFor="dob" className="block text-[18px]">
                Date Of Birth:
              </label>
              <input
                type="date"
                id="dob"
                placeholder="Enter Date of Birth"
                className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                onChange={handleChange}
                name="dob"
                value={dob}
              />
            </div>
          </article>

          <article className="flex gap-5 ">
            <div className="flex flex-col gap-2 w-[48%]">
              <label htmlFor="language" className="block text-[18px]">
                Language:
              </label>
              <input
                type="text"
                id="language"
                placeholder="Enter the Language"
                className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                onChange={handleChange}
                name="language"
                value={language}
                
              />
            </div>
            <div className="flex flex-col gap-2 w-[48%]">
              <label className="block text-[18px]">Gender:</label>
              <div className="flex gap-2 font-semibold text-lg">
                <input
                  type="radio"
                  value="Male"
                  onChange={handleChange}
                  name="gender"
                  checked={gender==="Male"}
                />
                <span>Male</span>
                <input
                  type="radio"
                  value="Female"
                  onChange={handleChange}
                  name="gender"
                  checked={gender==="Female"}
                />
                <span>Female</span>
                <input
                  type="radio"
                  value="Others"
                  onChange={handleChange}
                  name="gender"
                  checked={gender==="Others"}
                />
                <span>Others</span>
              </div>
            </div>
          </article>
          <article className="flex gap-5 ">
            <div className="flex flex-col gap-2 w-[100%]">
              <label htmlFor="address" className="block text-[18px]">
                Address:
              </label>
              <textarea 
                id="address"
                placeholder="Enter address"
                className="outline-none bg-white py-2 px-4 rounded-lg text-black"
                onChange={handleChange}
                name="address"
                value={address}
              />
            </div>
          </article>
          <article>
            <button className="w-[100%] p-2 bg-blue-600 hover:bg-blue-800 cursor-pointer text-lg rounded-lg">
              Submit
            </button>
          </article>
        </form>
      </article>
      {isLoading && <Spinner/>}
    </section>
  );
};

export default UpdateProfile;
