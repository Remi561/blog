import React from "react";
import { useRef } from "react";
import BlogPostItems from "./BlogPostItems";
import { FaChevronLeft } from "react-icons/fa6";
import { useBlogContext } from "../contexts/Blog";
import Header from "./Header";

const Posts = ({ children ,blogs}) => {
  const scrollRef = useRef(null);
  const date = new Date();
  

  const { scroll } = useBlogContext();
  const handleScroll = (direction) => {
    scroll(direction, scrollRef, 400);
  };

  return (
    <>
      <section className="flex justify-between items-center relative mb-3">
        <Header>{children}</Header>
        <div className="h-fit gap-3 flex items-center absolute -top-1/6 right-0">
          <button
            className="bg-gray-300 p-2 rounded-lg"
            onClick={() => handleScroll("left")}
          >
            <FaChevronLeft />
          </button>
          <button
            className="rotate-180 bg-gray-200 rounded-lg p-2"
            onClick={() => handleScroll("right")}
          >
            <FaChevronLeft />
          </button>
        </div>
      </section>

      <div
        ref={scrollRef}
        className=" py-4 flex items-center gap-4 overflow-x-auto h-full snap-x scroll-smooth  px-6 no-scrollbar"
      >
        {blogs.map((blog) => (
          <BlogPostItems key={blog.id} blog={blog} date={date} isRow={false} />
        ))}
      </div>
    </>
  );
};

export default Posts;
