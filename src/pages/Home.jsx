import React, { useEffect, useState } from "react";

import BlogItems from "../components/BlogItems";
import { useBlogContext } from "../contexts/Blog";
import Posts from "../components/Posts";
import NewPost from "../components/NewPost";
import Header from "../components/Header";
import { FaChevronLeft, FaCheck } from "react-icons/fa6";
import CategoriesList from "../components/CategoriesList";
import { replace, useSearchParams, useLoaderData } from "react-router";
import { motion, AnimatePresence } from "motion/react";

const Home = () => {
  const [searchParam, setSearchParams] = useSearchParams()
  const [message, setMessage] = useState('')
  const { blogs } = useLoaderData()
  
  const featuredPost = blogs.filter(blog => blog.featured_post === true)

  const date = new Date()
  useEffect(() => {
    const msg = searchParam.get('message')
    if (msg) {
      setMessage(msg)

      const timer = setTimeout(() => {
        setMessage('')
        setSearchParams({}, {replace:true})
      }, 4000)
      return ()=> clearTimeout(timer)
    }

  },[searchParam, setSearchParams])


  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      
    });
  };

  const newPost = blogs.filter(blog => formatDate(blog.created_at) === date.toLocaleDateString('en-US', {year: 'numeric', month:'short', day:'numeric'}) )

  
  

  // Shuffle the blogs array and select 3 random blogs
  const randomBlogs = [...blogs]
    .sort(() => 0.05 - Math.random() * 0.1)
    .slice(0, 3);

  

  return (
    <>
      <AnimatePresence>
        {message && (
        <motion.div initial={{y:-126}} animate={{y:0}} exit={{y:-126}} className='w-full fixed left-0 top-[126px] z-10 flex items-center justify-center'>
          <span className="flex items-center absolute gap-5 bg-green-300/60 backdrop-blur-3xl mx-auto p-3 rounded-md -top-8 capitalize text-default"><FaCheck className="p-3 rounded-full bg-green-700 shadow-md text-white"/> {message} </span>
        </motion.div>
      )}
      </AnimatePresence>
      
      
      <div className="flex flex-col md:flex-row gap-5 items-center justify-between " >
        {randomBlogs.map((blog) => (
          <BlogItems key={blog.id} blog={blog} />
        ))}
      </div>
      <section className="">
        <Posts blogs={blogs}>all Posts</Posts>
      </section>
      

      <section className="">
        <NewPost blogs={newPost}>New Post </NewPost>
      </section>
      <section className="-ml-[calc(50vw-50%)] w-screen overflow-hidden h-[550px] relative bg-gray-200 py-10">
       
        <div className="container mx-auto px-4">
          <Posts blogs={blogs}>recommended for you</Posts>
        </div>

      </section>

      <section>
        <Posts blogs={featuredPost}>featured post</Posts>
      </section>
    </>
  );
};

export default Home;
