import React from "react";
import Header from "../components/Header";
import { FaLocationDot, FaMessage } from "react-icons/fa6";
import { AiFillAccountBook, AiFillAndroid, AiOutlineAlert, AiOutlineMail, AiOutlinePhone } from "react-icons/ai";
import { useSearchParams, useLocation } from "react-router";

const About = () => {
 
  const Teams = [
    { name: 'Behzad pashaei', role: ' designer', img:'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1587&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { name: " cassie evans", role: 'programmer ', img:'https://images.unsplash.com/photo-1679611978819-f10168367155?q=80&w=1611&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'},
    { name: 'Louis hoebregts', role: 'marketing', img:'https://images.unsplash.com/photo-1624395213043-fa2e123b2656?q=80&w=1587&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { name: 'patricia', role: 'administrative' ,img:'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1528&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { name: 'James hoebrets', role: "CEO" , img:'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    {name:'Jon kantner', role:'financial', img:'https://images.unsplash.com/photo-1650630729397-810915b32ac9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}

  ]
  
  return(
    <div className="">
      <div className=" bg-gray-300 p-5 rounded-md ">
        <h1 className=" text-default font-family-Fira text-3xl capitalize mb-10">we pay attention to your needs and do the best design possible</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="">
            <p className=" text-md font-family-Fira">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam excepturi explicabo possimus ipsam accusantium mollitia iure cum, aut nisi cupiditate consectetur minus recusandae nesciunt modi. Deserunt, sunt. Tempore consequatur tempora dignissimos quisquam quidem quos hic accusantium perspiciatis ex laudantium ipsum porro impedit illo reprehenderit, facere itaque eaque repudiandae officia sapiente..</p>
          </div>
          <div className="w-full rounded-md overflow-hidden h-[400px]">
          <img src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" className="w-full h-full object-cover " />
          </div> 
        </div>
       
      </div>
      <div className="relative mt-10 flex md:flex-row flex-col gap-4 justify-between items-center w-full mb-15">
     
            <div className="absolute bg-gray-300 w-screen h-full -z-10 overflow-hidden py-4 -left-[calc(50vw-50%)]" ></div>
            <div className=" py-3 h-[300px] md:w-1/2  rounded-md w-full">
              <iframe src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d31654.652144376036!2d3.8322939264796494!3d7.372772839796934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x10398d9cfbdb8d45%3A0xd727c2257eeddfc4!2sSoteria%20Business%20School%2C%20DB%20Petrol%20Station%2C%20Ibadan!3m2!1d7.3684109!2d3.8774946!4m5!1s0x10398c8672515def%3A0x691af4c7b5bf0cd9!2sFoodCo%20Supermarket%2C%20Ibadan-Abeokuta%20Road%2C%20Ibadan!3m2!1d7.383470099999999!2d3.8335424999999996!5e0!3m2!1sen!2sng!4v1756156014233!5m2!1sen!2sng" width="600" height="450"  className="w-full h-full pointer-none" ></iframe>
            </div>
          
          
          <div className="w-full px-4 justify-self-start md:w-1/3 text-2xl font-family-Fira">
             <Header> Mega News Information</Header>
          <ul className="space-y-5 mt-5 relative after:content-[] after:absolute after:-left-2 after:bg-slate-600 after:w-1 after:h-full after:rounded-2xl after:top-0">
            <li className="text-default font-family-Fira text-sm flex items-center gap-2"><AiOutlineMail/> Email: Management@mega.com.</li>
            <li className="text-default font-family-Fira text-sm flex items-center gap-2"><AiOutlinePhone/> Phone: +1234567890.</li>
            <li className="text-default font-family-Fira text-sm flex items-center gap-2"><AiFillAccountBook /> Tips for staying ahead in your career.</li>
            <li className="text-default font-family-Fira text-sm flex items-center gap-2"><FaLocationDot /> Address : 123 Mega St, Ibadan, Nigeria</li>
          </ul>
          </div>

      </div>
      <div className="w-full">
        <Header>Mega News Teams</Header>
        <section className="flex flex-wrap gap-1 mt-9 ">
          {Teams.map(team => (
               <div className="dark:bg-gray-800 bg-slate-100 drop-shadow-2xl px-3 py-3 rounded-lg shad flex flex-col justify-between items-center h-[232px] flex-[200px] " key={team.name}> 
            <div className="w-30 h-30 rounded-md overflow-hidden">
                <img src={team.img} alt="" className="w-full h-full object-cover" />
            </div>
              <p className="capitalize font-family-Fira dark:text-white text-default">{ team.role}</p>
            <div className="bg-gray-200 w-full dark:text-white rounded-md p-2 text-center ">
                <p className="capitalize dark:text-white font-family-Fira ">{team.name}</p>
            </div>
          </div>
            ))}
        </section>
      </div>
      
    
    </div>
  );
};

export default About;
