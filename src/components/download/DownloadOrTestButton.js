import React from 'react'
import { useNavigate } from 'react-router-dom'


const DownloadOrTestButton = () => {
  const navigate = useNavigate();
  const clickHandler1 = () => navigate('/questions')
  const clickHandler2 = () => navigate('/downloadpage')


  return (
    <div className=' border md:m-24 md:mt-0  rounded-md shadow-md'>
      <div className='md:m-24 text-center mt-2'>
        <p className='text-xl md:text-3xl text-green-900 font-bold border-b ' >SELECT ANY ONE OPTION</p>
        <div className='text-sm m-6 font-semibold md:text-lg md:mt-8 text-start md:ml-24 '>
          <p className=''>1. Here you have two options ever you can take a test or Download the questins papper.</p>
          <p>2. Each questions carry equal Marks.</p>
          <p>3. Every corect questions get 5 Marks.</p>
        </div>
      </div>
      <div className='flex flex-row items-center mx-4 my-3 md:m-24 md:w-[70%]  gap-4 text-sm  md:p-4 md:mx-auto  text-black text-center rounded-xl mt-22 mb-22'>

        <button type='submit' className='w-[50%] p-3 text-center font-semibold  text-black rounded  bg-emerald-400 hover:border-emerald-400 hover:border-[1px] hover:bg-neutral-50 duration-200' onClick={clickHandler1}>Take Test</button>
        <button type='submit' className='w-[50%] p-3 text-center font-semibold  text-black rounded  bg-emerald-400 hover:border-emerald-400 hover:border-[1px] hover:bg-neutral-50 duration-200' onClick={clickHandler2}>Download Question</button>
      </div>
    </div>
  )
}

export default DownloadOrTestButton;
