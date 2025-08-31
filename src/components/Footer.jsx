import React from "react";
import { FaEnvelope, FaInstagram, FaTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <section className="relative mt-20">
      <div className="absolute inset-y-0 left-0 w-screen bg-gray-300  -z-20"></div>
      <div className=" z-10 flex flex-col md:flex-row gap-6 px-5 container mx-auto justify-between">
        <div className="w-full ">
          <ul className="grid grid-cols-1 grid-flow-dense lg:grid-cols-2 lg:justify-items-end md:px-7 py-10 gap-y-3">
            <li>
              <header className="capitalize text-xl font-bold text-default font-family-Fira relative after:content-[] after:absolute after:-left-2 after:bg-primary after:w-0.5 after:h-1.5 after:rounded-2xl after:top-1/3 mb-5">
                Mega News
              </header>
              <p className="font-family-Fira t text-default">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia
                possimus dolores recusandae. Inventore quibusdam error laborum
                perferendis a odit voluptatem! Lorem ipsum dolor sit amet
                consectetur adipisicing elit. Laudantium quis beatae incidunt
                necessitatibus veritatis ipsum, tenetur aliquam ut. Nostrum,
                omnis?
              </p>
            </li>
            <li>
              <header className="capitalize text-xl font-bold text-default font-family-Fira relative after:content-[] after:absolute after:-left-2 after:bg-primary after:w-0.5 after:h-1.5 after:rounded-2xl after:top-1/3 mb-5">
                Categories
              </header>
              <ul className="flex flex-col gap-3 ">
                <li className="capitalize text-sm text-default font-family-Fira cursor-pointer transition-all duration-150 ease-in-out hover:text-primary ">
                  culture
                </li>
                <li className="capitalize text-sm text-default font-family-Fira cursor-pointer transition-all duration-150 ease-in-out hover:text-primary">
                  fashion
                </li>
                <li className="capitalize text-sm text-default font-family-Fira cursor-pointer transition-all duration-150 ease-in-out hover:text-primary">
                  featured
                </li>
                <li className="capitalize text-sm text-default font-family-Fira cursor-pointer transition-all duration-150 ease-in-out hover:text-primary">
                  foods
                </li>
                <li className="capitalize text-sm text-default font-family-Fira cursor-pointer transition-all duration-150 ease-in-out hover:text-primary">
                  health living
                </li>
                <li className="capitalize text-sm text-default font-family-Fira cursor-pointer transition-all duration-150 ease-in-out hover:text-primary">
                  technology
                </li>
              </ul>
            </li>
            <li>
              <header className="capitalize text-xl font-bold text-default font-family-Fira relative after:content-[] after:absolute after:-left-2 after:bg-primary after:w-0.5 after:h-1.5 after:rounded-2xl after:top-1/3 mb-5">
                Newsletters
              </header>
              <form
                action=""
                className="bg-gray-200 rounded-md flex items-center justify-between p-2 w-65"
              >
                <input
                  type="text"
                  className="border-0 outline-none w-[90%] text-sm placeholder:text-sm"
                  placeholder="Write your email"
                />
                <FaEnvelope />
              </form>
            </li>

            <li>
              <header className="capitalize text-xl font-bold text-default font-family-Fira relative after:content-[] after:absolute after:-left-2 after:bg-primary after:w-0.5 after:h-1.5 after:rounded-2xl after:top-1/3 mb-5">
                social network
              </header>

              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 bg-linear-65 from-purple-500 to-pink-500 px-3 py-2 rounded-xl overflow-hidden justify-center cursor-pointer transition-all duration-500 ease-in-out  hover:from-purple-500/50  hover:to-pink-500/50">
                  <span>
                    <FaInstagram className="text-white text-xl" />
                  </span>
                  <p className="text-white text-sm"> Instagram</p>
                </button>
                <button className="bg-linear-65 from-blue-500 to-slate-900/50 p-2 rounded-lg cursor-pointer ">
                  <FaTwitter className="text-white" />
                </button>
              </div>
            </li>
          </ul>
        </div>
        <section className=" w-full md:w-1/2 flex lg:flex-row flex-col justify-between px-2 py-10 space-y-20 space-x-10">
          
          <div className="w">
            <header className="capitalize text-xl font-bold text-default font-family-Fira relative after:content-[] after:absolute after:-left-2 after:bg-primary after:w-1 after:h-2 after:rounded-2xl after:top-1/3 mb-5">
              follow on Instagram
            </header>

            <section className="grid grid-cols-3 gap-3">
              <img
                src="https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=1506&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt=" cyclist"
                className="inline-block w-20 h-20 rounded-xl"
              />

              <img
                src="https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=1506&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt=" cyclist"
                className="inline-block w-20 h-20 rounded-xl"
              />
              <img
                src="https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=1506&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt=" cyclist"
                className="inline-block w-20 h-20 rounded-xl"
              />
              <img
                src="https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=1506&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt=" cyclist"
                className="inline-block w-20 h-20 rounded-xl"
              />
              <img
                src="https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=1506&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt=" cyclist"
                className="inline-block w-20 h-20 rounded-xl"
              />
            </section>
          </div>
        </section>
      </div>
    </section>
  );
};

export default Footer;
