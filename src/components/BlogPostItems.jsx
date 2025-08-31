import React, { useState } from "react";
import { FaBookmark } from "react-icons/fa6";
import { useAuth } from "../contexts/AuthContext";
import { AiOutlineStar } from "react-icons/ai";
import { FaStar } from "react-icons/fa6";
import { supabase } from "../configs/supabase";
import { Link } from "react-router";



const BlogPostItems = ({ blog, date, isRow }) => {
  const [blogPost, setBlogPost] = useState(blog)
  
  const toggleFeatured = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!blogPost.featured_post) {
      await supabase.from('blog_posts').update({ featured_post: false }).neq('id', blogPost.id)
    }
    await supabase.from('blog_posts').update({ featured_post: !blogPost.featured_post }).eq('id', blogPost.id) 

    
    
    setBlogPost(prev => ({...prev, featured_post: !prev.featured_post}))
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      
    });
  };
  


  const { user } = useAuth()
  

  return (
    <Link to={`/${blog.id}`}
      className={`bg-gray-200 rounded-lg p-2 snap-start    flex shrink-0   items-center gap-4 ${isRow ? "flex-row" : "flex-col basis-[300px]   "} shadow-sm`}
    >
      <div className={`${isRow ? 'w-[50%] '  : 'w-[98%]'} h-52 rounded-md overflow-hidden`}>
        <img
          src={blogPost.image_url}
          alt=""
          className="w-full h-full object-fit"
        />
      </div>
      <div className={`flex flex-col gap-2 ${isRow? 'w-1/2 justify-around h-full' : 'w-full'}`}>
        <section className="space-y-3">
          <h1 className="text-xl font-bold capitalize font-family-Fira line-clamp-1 ">
            {blogPost.title}
          </h1>
          <p className="text-sm capitalize font-light text-default font-family-Fira line-clamp-2">
            {blogPost.description}
          </p>
        </section>

        <section className="flex items-center justify-between bg-slate-300 rounded-lg py-2 px-3">
          <div className="flex gap-3 items-center">
            
            
            <label htmlFor="" className="dark:text-white">
              <h2 className=" font-family-Fira text-sm font-bold">{user?.id === blogPost.user_id ? <p>You</p> : <>{blogPost.author}</>}</h2>
              
              <p className="text-sm ">{formatDate(blogPost.created_at)}</p>
            </label>
            
          </div>
          <button onClick={toggleFeatured}>{user?.id === blogPost.user_id && (<>{blogPost.featured_post ?<FaStar className="text-primary text-xl"/>:<AiOutlineStar className="text-xl text-primary"/>  }</>) }</button>
        </section>
      </div>
    </Link>
  );
};

export default BlogPostItems;
