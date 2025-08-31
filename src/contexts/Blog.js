import { createContext, useContext } from "react";
export const BlogContext = createContext();

export const useBlogContext = () => {
  const { blogs, setBlogs, scroll } = useContext(BlogContext);

  if (blogs == undefined) {
    throw new Error("You need to specified the value props");
  }
  return { blogs, setBlogs, scroll };
};
