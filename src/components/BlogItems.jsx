import React from "react";
import { Link } from "react-router-dom";

const BlogItems = ({ blog, date }) => {
  return (
    <Link
      to={`${blog.id}`}
      className="shadow-sm rounded-md overflow-hidden inline-block relative "
    >
      <div className="w-full md:w-[400px] md:h-[300px] lg:w-[500px] lg:h-[350px] xl:w-[600px] xl:h-[400px]">
        <img
          src={blog.image_url}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="px-4 text-white absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end items-start gap-2 py-4">
        <span className="text-sm font-family-Playfair text-white dark:text-neutral-400 capitalize bg-primary rounded-md px-2 py-1 inline-block">
          {blog.category ? `# ${blog.category}` : "#general"}
        </span>
        <h1 className="text-2xl lg:text-4xl font-bold font-family-Fira dark:text-white transition-colors duration-150 ease-in-out whitespace-nowrap text-ellipsis w-[95%] overflow-hidden lg:whitespace-normal lg:w-full line-clamp-2 ">
          {blog.title}
        </h1>
      </div>
    </Link>
  );
};

export default BlogItems;
