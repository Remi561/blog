import React from 'react'

const NotFound = () => {
  return (
      <div className='flex flex-col items-center justify-center h-[calc(100vh-55vh)] space-y-3 text-center'>
          <h1 className='font-bold text-red-500 text-9xl drop-shadow-2xl font-family-Fira drop-shadow-red-500   '>404</h1>
          <p className='text-gray-500 text-sm dark:text-background'>OPPs! the page you are looking for does not exist Please use search for help.</p>
    </div>
  )
}

export default NotFound