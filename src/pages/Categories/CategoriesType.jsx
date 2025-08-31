
import React, { useEffect, useState } from 'react'
import { useLoaderData, useNavigation } from 'react-router'

import { Loading } from '../../components/Loading'
import CategoriesItems from '../../components/CategoriesItems'
import { supabase } from '../../configs/supabase'

const CategoriesType = () => {
  const { blogs } = useLoaderData()
  const navigation = useNavigation()
  const [publicBlog, setPublicBlogs] = useState([])
  // useEffect(() => {
  //   const imageBlogs = blogs.map(blog => {
  //     const { data: imageUrl } = supabase.storage.from('blog_post_images').getPublicUrl(blog.image_url)
      
  //     return{...blog, image_url: imageUrl.publicUrl }
  //   })

  //   setPublicBlogs(imageBlogs)
  // }, [])
  return (
    <>
      {navigation.state === 'loading'? <Loading/> : <CategoriesItems blogs={blogs}/>}
    </>
  )
}

export default CategoriesType