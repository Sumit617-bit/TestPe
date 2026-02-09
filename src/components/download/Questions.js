import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { AnsValidate } from '../../service/Ai/OpenAi';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
const QuestionsStyle = () => {
    let [current,setNext]=useState(0);
    
    const questions=useSelector(state=>state.AiQuestion.question)
    console.log("i am from style the questions ->>>",questions)
    const nextQuestions=()=>setNext(current+1)
    const dispatch=useDispatch();
    const navigate=useNavigate();

    const [answers, setAnswers] = useState({});
  
  const handleAnswerChange = (questionIndex, selectedOption) => {
    setAnswers({
      ...answers,
      [questionIndex]: selectedOption
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Send answers to backend for validation
    console.log("user usetions are",questions)
    console.log("User's answers:", answers);
    dispatch(AnsValidate(answers, questions,navigate))
    // You can now send 'answers' to your backend API for validation
  };
  const id=document.getElementById('pdf-content')
  if(questions===null){
    toast.error("first generate the questions")
    navigate("/testpage")
  }

  return (
   
    <div className=' w-full mx-auto text-center border  rounded-lg m-12' id={id}>
    
    <h1 className='text-xl  text-black font-bold m-8'>Question Paper</h1>
    <div  id="pdf-content" className='w-[100%]  text-start p-8 ' >
      
     
        {questions.map((question, index) => (
          <div key={index} className=' m-4' >
            <p>{`${index+1} ${question.question}`}</p>
            <ul className=' m-2'>
              {question.options.map((option, optionIndex) => (
                <li key={optionIndex} >
                  <label>
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option}
                      checked={answers[index] === option}
                      onChange={() => handleAnswerChange(index, option)}
                    />
                    {option}
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ))}
      
      
    </div>
  </div>
  )
}

export default QuestionsStyle;
