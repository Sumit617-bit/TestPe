import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import AiquestionsFormateStyle from '../components/AIQuestion/AiquestionsFormateStyle';
import QuestionsStyle from '../components/AIQuestion/QuestionsStyle';
import TimeComp from '../components/AIQuestion/TimeComp';
import DownloadFormate from '../components/download/DownloadFormate';
import DownloadOrTestButton from '../components/download/DownloadOrTestButton';


const TestPage = () => {
    const question=useSelector(state=>state.AiQuestion.question)
    const loading=useSelector(state=>state.auth.loading)
    const questionData=useSelector(state=>state.AiQuestion.questionData)

  return (
    <div className='mr-1 ml-1 md:h-screen   '>
      <div className='flex flex-col  w-full mb-6 h-48 md:h-[280px] bg-gradient-to-r from-gray-800 via-indigo-950 to-gray-500 text-black text-center rounded-b-xl md:rounded-b-3xl mt-2'>
        <p className=' text-white text-xl md:text-4xl font-bold mt-28 md:mt-40 '>WE ARE USING MOST ADVANCE MODEL</p>
      </div>
      <div>
      {
        questionData ? (<DownloadOrTestButton />): (<AiquestionsFormateStyle />)
      }
      {/* <AiquestionsFormateStyle /> */}
     {/* <DownloadFormate/> */}
      
     </div>
        
    </div>
  )
}

export default TestPage;
