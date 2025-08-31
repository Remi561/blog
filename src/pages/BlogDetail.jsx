import React from "react";
import { useAuth } from "../contexts/AuthContext";
import Header from "../components/Header";
import { useLoaderData } from "react-router";

const BlogDetail = () => {
  const {user} = useAuth()

  const { blog,blogs } = useLoaderData()



  return (
    <div className="flex md:flex-row flex-col  gap-2 overflow-visible" >
      <section className="flex-1 md:w-[70%] w-full">
        <div className="px-3 py-3 bg-gray-200 rounded-lg space-y-2">
          <h2 className="text-2xl capitalize">{blog.title}</h2>
          <div className="w-full max-w-[1076px] h-[506px]">
            <img src={blog.image_url} alt="" className="rounded-md w-full h-full object-cover"/>
          </div>
          
        </div>
        
          <p className="capitalize mt-2 ">{blog.description}</p>
      
      </section>
      <section className="md:w-[25%] space-y-5">
        <div className="flex justify-between items-center-safe gap-2 bg-gray-300 rounded-lg px-2 py-3">
          
          <div className="rounded-md">
            <h2 className=" font-family-Fira text-sm font-bold">{user?.id === blog.user_id ? <p>{blog.author}(You)</p> : <>{blog.author}</>}</h2>
          
          </div>
          
        </div>

        <div className="bg-gray-300 rounded-lg p-4">
          <Header>Top post</Header>
          <ul className="space-y-4 mt-5">
            
            {blogs.length ? (
              <>
                {blogs.map(blog => ( <li className="flex items-center gap-2" key={blog.id}> 
              <div className="">
              <img src={blog.image_url} alt="" className="w-20 h-20 rounded-xl object-cover"/>
              </div>
                
             
              <div className="w-1/2">
                <h2 className="line-clamp-1 text-xl font-semibold">{blog.title}</h2>
                <p className="line-clamp-1">{blog.description}</p>
              </div>
            </li> ))}
            </>) : <p>not found</p>}
           
          </ul>
        </div>
      </section>
    </div>
  );
};

export default BlogDetail;
