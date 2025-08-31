import React from 'react'
import { FaFile, FaFolder, FaPlus, FaX,  } from 'react-icons/fa6'
import { useRef, useState } from 'react';

import { AiOutlineSend } from 'react-icons/ai';
import { Form, useNavigation, useActionData, useLocation } from 'react-router';
import { useAuth } from '../contexts/AuthContext';


const Contact = () => {
    const navigation = useNavigation();
    const { user } = useAuth()
    const email = user?.user_metadata?.email
   
 
  
    const inputRef = useRef(null);
    const [files, setFiles] = useState(null);
    const handleFileChange = () => {
        const el = inputRef.current;
        if(!el) return
        const file = el.files[0];
        if(file) {
      
            setFiles(file);
        }
        else {
            return({error: 'No file selected'})
        }        
    }
    return (
      <Form method='POST' encType='multipart/form-data' name='contact'  className='flex flex-col gap-y-5 my-10'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5    '>
                <section className='flex flex-col gap-y-3'>
                    <label htmlFor='subject'  className='capitalize font-family-Fira text-lg'>Subject</label>
                    <div  className='bg-gray-200 rounded-md '>
                        <input className=' w-full px-2 py-3 outline-none bg-transparent border-0' type="text" id='subject' name="subject"   required />
                    </div>
                </section>
                
                <section className='flex flex-col gap-y-3'>
                    <label htmlFor='name'  className='capitalize font-family-Fira text-lg'>Name</label>
                    <div  className='bg-gray-200 rounded-md '>
                        <input className=' w-full px-2 py-3 outline-none bg-transparent border-0' type="text" id='name' name="name" required   />
                    </div>
                </section>
                
                <section className='flex flex-col gap-y-3'>
                    <label htmlFor='email' className='capitalize font-family-Fira text-lg'>Email</label>
                    <div  className='bg-gray-200 rounded-md '>
                        <input className=' w-full px-2 py-3 outline-none bg-transparent border-0 text-gray-400' type="email" id='email' name="email" value={email} readOnly required  />
                    </div>
                </section>
                
                <section className='md:col-span-2 h-full  '>
                    <label htmlFor='message' className='capitalize font-family-Fira text-lg'>Explaination</label>
                    <div  className='bg-gray-200 rounded-md  h-70'>
                        <textarea className=' w-full h-full px-2 py-3 outline-none bg-transparent border-0' name="message" id='message' resize='none' rows="5" required></textarea>
                    </div>
                </section>
                <section className='md:col-span-1 h-full flex flex-col '>
                    <label htmlFor='image' className='capitalize font-family-Fira text-lg'>Add files</label>
                    <div className='bg-gray-200 rounded-md h-70 flex items-center justify-center flex-col' >
                        <div className='w-[95%] h-[95%] flex items-center justify-center flex-col gap-y-3  rounded-md border-dotted border-gray-400 relative' >
                            <input ref={inputRef} type="file"  name="file" id="image" accept='image/*' placeholder='input your image here' className='sr-only' onChange={handleFileChange}/>
                            {files !== null ?
                                <>
                                    <img src={URL.createObjectURL(files)} alt="" className='w-full h-full object-cover' />
                                    <button className='bg-black/70 backdrop-blur-4xl dark:bg-white/70 px-2 py-2 rounded-full absolute -top-3 -left-3' onClick={()=>setFiles(null)}><FaX className='text-white dark:text-black'/></button>
                                </>
                                : (
                                <>
                                    <FaFolder className='text-gray-500 text-7xl' />
                            <div className=''>
                                <label htmlFor="image" className='cursor-pointer flex gap-2 capitalize border px-2 py-1 rounded-lg text-gray-500 items-center text-sm'><FaPlus/> select</label>
                                
                            </div>
                                </>
                                
                        )}
                        </div>
                        

                    </div>
                </section>

            </div>
            <button className='cursor-pointer text-white px-4 py-2 rounded-lg self-end flex items-center gap-2 bg-red-400 hover:bg-red-500 transition-all duration-200  ' disabled={navigation.state === 'submitting'}> {navigation.state == 'submitting' ? (<><div className='w-4 h-4 border-l-0 border-t-0 animate-spin rounded-full border border-white'></div> submitting</>) : (<><AiOutlineSend/> submit</>)}</button>
      </Form>
    
  )
}

export default Contact