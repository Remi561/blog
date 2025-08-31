import React from 'react'
import { useLoaderData, useSearchParams } from 'react-router'
import BlogPostItems from '../components/BlogPostItems'

const Search = () => {
  const { blogs } = useLoaderData()
  const [searchParam] = useSearchParams()
  const param = searchParam.get('q')
  return (
    <div>
      {blogs.length ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-3'>
          {blogs.map(blog => (<BlogPostItems key={blog.id} blog={blog} isRow={false} />))}
          </div>) : <p className='text-2xl text-primary text-center'> no result "{param}" found </p>}
    </div>
  )
}

export default Search