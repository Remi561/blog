import React from 'react'
import CategoriesLists from '../../components/CategoriesList'
import { useBlogContext } from '../../contexts/Blog'
import { Outlet } from 'react-router'

const Categories = () => {
    
  
  return (
      <div>
            <CategoriesLists />
        <div className='mt-5'>
        <Outlet   />
        </div>
      

          
    </div>
  )
}

export default Categories