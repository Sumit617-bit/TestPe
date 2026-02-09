import React from 'react'
import { useNavigate } from 'react-router-dom'
import StripStyle from '../components/common/StripStyle'
import TestData from '../components/TestData';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';
import { setPopStyle } from '../central/slices/authslice';
import PopUploginForm from '../components/common/PopUploginForm';

const Home = () => {
  let navigate = useNavigate();
  const dispatch = useDispatch();
  const token = useSelector(state => state.auth.token)
  const pop_up = useSelector(state => state.auth.pop_up)
  const handler = () => {
    if (!token) {
      toast.success("you have to login first")
      dispatch(setPopStyle(true))
    } else {

      navigate("/testpage")
    }
  }

  return (

    <div className='' >
      {
        pop_up ? (<PopUploginForm />) : (<></>)
      }
      <div className='grid place-content-center w-full sm:h-42 md:h-96 mt-[5px] bg-gradient-to-r from-gray-900 via-indigo-950 to-gray-700 text-black sm:rounded-b-[10px] md:rounded-b-[30px] rounded-xl py-4   '
      >
        <div className='flex flex-col h-full gap-8 mt-24 '>
          <p className='text-white font-bold sm:text-[30px]  md:text-[40px]   cursor-pointer' > AI POWERED QUESTIONS GENERATOR </p>
          <button onClick={handler} className='text-[8px] md:text-sm font-bold bg-zinc-300 rounded-3xl p-1 md:py-2 px-4 md:w-[35%] mx-auto text-black hover:bg-neutral-50'>TAKE TEST</button>
        </div>
      </div>
      <StripStyle value={"TEST YOUR SKILL"} />
      <TestData />
      <StripStyle value1={"b-full mt-3"} />
      <div className='text-3xl font-bold text-black text-center'>
      </div>
    </div>
  )
}

export default Home;
