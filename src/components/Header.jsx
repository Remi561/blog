import React from "react";

const Header = ({ children }) => {
  return (
    <header className="capitalize text-xl font-bold text-default font-family-Fira relative after:content-[] after:absolute after:-left-2 after:bg-primary after:w-1 after:h-2 after:rounded-2xl after:top-1/3 ">
      {children}
    </header>
  );
};

export default Header;
