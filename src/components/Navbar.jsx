import React, { useEffect, useState } from "react";
import { FaBookmark, FaChevronDown, FaMagnifyingGlass } from "react-icons/fa6";

import { Link, Navigate, NavLink, redirect, useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { supabase } from "../configs/supabase";
import { Form } from "react-router";
import { FaPlus, FaHamburger, FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence, backInOut, easeInOut } from "motion/react";
const Navbar = () => {
  const navigate = useNavigate()
  const [isVisible, setIsVisible] = useState(false)
  const navitems = [
  { name: "categories",  path: "categories" },
  { name: "contact us", path: "contact" },
  { name: "about us",  path: "about" },
];
  const { user } = useAuth();

  const name = user?.user_metadata?.full_name


  const handleSignOut = async() => {
    const { error } = await supabase.auth.signOut()
    if (error) {
      return {error: error.message}
    }
    return navigate('/login')


  }


  

  return (
    <div className=" flex items-center justify-between container mx-auto px-4 md:px-0 relative">
      <AnimatePresence initial={false}>
        {isVisible ? (
        <motion.div initial={{x:300}} animate={{x: 0}} exit={{x:300, opacity:0}}  className=" w-full sm:w-[400px] fixed h-full z-50 top-0 right-0 bg-white/60 backdrop-blur-3xl px-3 py-2">
        <motion.button initial={{rotate: 0}} whileInView={{rotate:180, }} transition={{delay: 0.3, duration: 0.6}} onClick={()=> setIsVisible(false)}><FaTimes /></motion.button>
        <Form
          
          action="search"
          className="bg-gray-300 rounded-md mt-5 flex py-3 items-center  w-full justify-between px-2"
        >
          <input
            name="q"
            id=""
            type="text"
            placeholder="seach here"
            className="border-0 outline-none w-[90%]"
          />
          <button className="flex w-[10%] h-full items-center justify-center outline-none border-0 cursor-pointer">
             <FaMagnifyingGlass className=" font-bold" />
          </button>
         
        </Form>
     
           <ul className=" flex flex-col mt-10 gap-5 ">
          {navitems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `border-b p-4 transition-all duration-200 ease-initial flex items-center capitalize font-family-Fira cursor-pointer hover:text-default/75 ${isActive? 'bg-red-400 text-white' :null}
                 
                `
              }
            >
              {item.name}
             
              
            </NavLink>
          ))}
        </ul>
        
      </motion.div>
      ): null}
      </AnimatePresence>
      
      <div className="flex items-center gap-20 w-1/2">
        <Link className="text-4xl font-extrabold text-primary font-family-Playfair">
          Blog
        </Link>
        <ul className=" hidden lg:flex items-center gap-5 ">
          {navitems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `relative transition-all duration-200 ease-initial flex items-center capitalize font-family-Fira cursor-pointer hover:text-default/75 ${
                  isActive
                    ? "after:content-[] after:w-3 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-primary after:rounded-4xl"
                    : ""
                }`
              }
            >
              {item.name}
              
            </NavLink>
          ))}
        </ul>
      </div>
      <div className="flex items-center gap-5 w-1/2 justify-end">
        <Form
          
          action="search"
          className="bg-gray-300 rounded-md py-3 hidden items-center max-w-[400px] w-full justify-between px-2 lg:flex"
        >
          <input
            name="q"
            id="search"
            type="text"
            placeholder="seach here"
            className="border-0 outline-none w-[90%]"
          />
          <button className="flex w-[10%] h-full items-center justify-center outline-none border-0 cursor-pointer">
             <FaMagnifyingGlass className=" font-bold" />
          </button>
         
        </Form>

        <Link to={'create'} className="bg-primary rounded-full p-1.5 ">
          <FaPlus className="text-white text-2xl"/>
        </Link>

        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-primary"></span>
          <p className="text-sm capitalize">
           

            <span>{user !==null ? `welcome, ${name.split(' ')[0]}` : (<button onClick={() => navigate('/login')} className="absolute -bottom-14 right-4 bg-black/40 text-white backdrop-blur-2xl w-fit px-3 py-1 rounded-md  hover:text-primary duration-300 ease-in-out transition-all"> sign in </button>)}</span>
          </p>
          <motion.button className="lg:hidden" onClick={() => setIsVisible(true)}>
                <FaBars className=""/>
          </motion.button>
          
        </div>
      </div>
      {user ? 
        (
          <>
            {}
          </>
          ) : null }
        
    </div>

         
  );
};

export default Navbar;
