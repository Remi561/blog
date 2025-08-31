import {useState} from 'react'
import BlogPostItems from '/src/components/BlogPostItems'
import NotFound from '../pages/NotFound'
const CategoriesItems = ({blogs}) => {
  const [currentPage, setCurrentPage] = useState(1)
     
        const date = new Date()
        
        const blogsPerPage = 12
        const totalPage = Math.ceil(blogs.length / blogsPerPage)
    
        const startIndex = (currentPage - 1) * blogsPerPage;
        const endIndex = startIndex + blogsPerPage
        const currentBlogs = blogs.slice(startIndex, endIndex) 
    // grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-3
      
      return (
        
        <>
          <div className=''>
            {currentBlogs.length ? (
              <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
                {currentBlogs.map(blog => <BlogPostItems blog={blog} date={date} isRow={false} key={blog.id} />)}
              </div>
            ):<NotFound/>}
          </div>
            
            
            {currentBlogs.length ? (<section className='flex items-center gap-5 mt-9'>
                <button className='flex items-center gap-3 bg-gray-300 disabled:bg-gray-200 rounded-md text-default px-3 py-1' onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage == 1}>Prev</button>
                <div className='flex items-center gap-2'>
                   {Array.from({ length: totalPage }, (_, i) => (
                    <button className={`${currentPage == i+1 ? 'bg-gray-300 px-3 py-1 rounded-md text-default' : null}`} key={i} onClick={() => setCurrentPage(i+1)}>{i + 1}</button>
                ))} 
                </div>
                <button className='bg-gray-300 rounded-md px-3 py-1 disabled:bg-gray-200 flex items-center gap-3' onClick={()=> setCurrentPage(prev => Math.min(prev+1, totalPage))} disabled={currentPage == totalPage}>next</button>
  
            </section>): null}
              
          </>

            )
}

export default CategoriesItems