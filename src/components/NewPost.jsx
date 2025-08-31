import Header from "./Header";
import BlogPostItems from "./BlogPostItems";
import {useState} from 'react'



const NewPost = ({children, blogs}) => {
  const [showAll, setShowAll] = useState(false)
  const date = new Date()
  
  const displayItems = showAll? blogs : blogs.slice(0,4)
 
  return (
    <section className="space-y-6">
      <div className="flex justify-between items-center ">
        <Header>{children}</Header>
        <button className="bg-gray-200 text-sm px-3 py-2 rounded-lg hover:bg-gray-300 transition-all duration-300 ease-in-out hover:scale-105" onClick={()=> setShowAll(curr => !curr)}>
          <span className="text-gray-500">{showAll ?"show less": "show all"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 h-1/2 overflow-hidden">
        {displayItems.map(blog => (
          <BlogPostItems key={blog.id} blog={blog} date={date} isRow={true}/>
        ))}
      </div>
    </section>
  );
};

export default NewPost;
