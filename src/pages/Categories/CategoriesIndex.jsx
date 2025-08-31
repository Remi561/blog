import { useBlogContext } from '/src/contexts/Blog'
import React, { useState } from 'react'
import { useLoaderData } from 'react-router'

import CategoriesItems from '/src/components/CategoriesItems'


const CategoriesIndex = () => {
  const {blogs}  =useLoaderData()

    
    
    return (
      
        <CategoriesItems blogs={blogs} />
  )
}

export default CategoriesIndex