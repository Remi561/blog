import React, { useEffect } from 'react'
import { FaMailBulk } from 'react-icons/fa'



const EmailVerified = () => {
    
    
   
    
    
    return (
     
      <div className=' bg-gray-200/50 backdrop-blur-3xl rounded-md p-5 max-w-lg mx-auto mt-10 text-center space-y-4 flex flex-col items-center justify-center'>
        <span className='text-6xl text-primary '><FaMailBulk /></span>
        <div className='space-y-2 '>
          <h1 className='text-center text-2xl capitalize font-bold text-default'>Email Verification</h1>
          <p className='text-default'>A verification link has been sent to your email address. Please check your inbox and click the link to verify your email.</p>
          <p className='text-gray-600 text-sm '>After verifying, this page will automatically redirect you to the homepage.</p>
        </div>
      
    </div>
  )
}

export default EmailVerified 