import React, { useContext, useState } from "react";
import { AuthContextAPI } from "../../context/AuthContext";
import { NavLink } from "react-router-dom";
import { UserContextAPI } from "../../context/UserContext";

const UserAccount = () => {
  let { authUser } = useContext(AuthContextAPI);
  let { userProfile } = useContext(UserContextAPI);
  return (
    <section className="h-[100%] w-[100%] flex justify-center items-center">
      <article className="min-h-[300px] w-[40%] bg-slate-900 rounded-xl p-4">
        <header className="h-[100px] w-[100%] bg-slate-700 rounded-t-xl flex flex-col items-center">
          <img
            src={authUser?.photoURL}
            className="h-28 w-28 rounded-full -mt-16"
          />
          <h2>{authUser?.displayName}</h2>

          <h2>{authUser?.email}</h2>
        </header>
        {userProfile ? (
          <div className="mt-2  ">
            <h2 className="text-2xl text-gray-500 font-serif">Personal Info:</h2>
            <article className="flex flex-wrap gap-4 mt-2">
              <div className="w-[48%] bg-slate-700 py-2 px-4 rounded-lg">
                <h3 className="text-indigo-400 font-serif text-lg">Phone Number:</h3>
                <p>{userProfile?.phoneNumber}</p>
              </div>
              <div className="w-[48%] bg-slate-700 py-2 px-4 rounded-lg">
                <h3 className="text-indigo-400 font-serif text-lg">Date Of Birth:</h3>
                <p>{userProfile?.dateOfBirth}</p>
              </div>
              <div className="w-[48%] bg-slate-700 py-2 px-4 rounded-lg">
                <h3 className="text-indigo-400 font-serif text-lg">Languages:</h3>
                <p>{userProfile?.language}</p>
              </div>
              <div className="w-[48%] bg-slate-700 py-2 px-4 rounded-lg">
                <h3 className="text-indigo-400 font-serif text-lg">Gender:</h3>
                <p>{userProfile?.gender}</p>
              </div>
              <div className="w-[100%] bg-slate-700 py-2 px-4 rounded-lg">
                <h3 className="text-indigo-400 font-serif text-lg">Address:</h3>
                <p>{userProfile?.address}</p>
              </div>
            </article>
          </div>
        ) : (
          <>
            <div className="w-[100%] h-[150px]  flex justify-center items-center flex-col gap-4">
              <h2 className="text-lg">User Data Not Present</h2>
              <NavLink
                to="/user-profile/update-profile"
                className="bg-blue-600 py-2 px-4 rounded-lg"
              >
                Add User Data
              </NavLink>
            </div>
          </>
        )}
      </article>
    </section>
  );
};

export default UserAccount;
