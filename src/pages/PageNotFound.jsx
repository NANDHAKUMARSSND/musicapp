import React from "react";
import { NavLink } from "react-router-dom";

const PageNotFound = () => {
  return (
    <section className="w-[100vw] h-[100vh] bg-slate-700 text-center justify-center items-center flex">
      <header className=" w-[800px] h-[200px]  text-4xl  font-serif">
        <h1>404</h1>
        <h1>Page Not Found!</h1>
        <h1>Enter The Correct Url</h1>
        {/* <h1>Back To Home</h1> */}
        {/* <button className=" mt-2 p-2 bg-blue-600 w-20 rounded-lg font-medium text-xl"><NavLink to="/">Home</NavLink></button> */}
      </header>
    </section>
  );
};

export default PageNotFound;
