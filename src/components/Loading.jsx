import React from 'react'

export const Loading = () => {
  return (
    <div className='text-2xl text-primary z-10  bg-white/50 backdrop-blur-3xl fixed w-full h-full inset-0 flex items-center justify-center'>
      <div className="flex justify-center items-center space-x-2">
        <div className="w-3 h-3 bg-primary rounded-full animate-bounce"></div>
        <div className="w-3 h-3 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-3 h-3 bg-primary rounded-full animate-bounce [animation-delay:-0.6s]"></div>
    </div>
    </div>
  )
}
