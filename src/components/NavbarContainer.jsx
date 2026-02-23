import React from "react";
import Logo from "./Logo"
import Menu from "./Menu";

const NavbarContainer = () => {
  return (
    <header className="h-[70px]    w-[100%] bg-slate-700 shadow-2xl z-10 sticky top-0" >
      <article className="w-[90%] m-auto h-[100%] flex items-center justify-between">
        <Logo />
        <Menu/>
      </article>
    </header>
  );
};

export default NavbarContainer;
