import React from "react";
import signupImg from "../assets/signup.png"
import teach from "../assets/teacher.jpg"
import hr from "../assets/hr.avif"
import publish from "../assets/publish.avif"
import questions from "../assets/questions.png"
import template from "../assets/template3.jpg"
import { NavLink } from 'react-router-dom';
const data = [{
  title: "Teachers and Schools",
  desc: "Teachers and Schools can use the QuizFuiz authoring tool to create worksheets easily in a few seconds. They can avoid repetitive questions chosen from a fixed question bank every year.",
  image: teach,
},
{
  title: "HR Teams",
  desc: "HR teams can use QuizFuiz  to create assessments from compliance documents. Every time there is a change in policies, assessments could be generated and given to employees to make sure that they have read and understood the new policies.",
  image: hr,
},
{
  title: "Publishers and Edtech Companies",
  desc: "Textbook publishers and edtech companies can use QuizFuiz  instead of outsourcing the assessment creation process. They can have a small in-house team and save hugely on time and cost.",
  image: publish,
},]
const About = () => {


  return (
    <div class=" grid gap-8">
      <div className='grid place-content-center w-full h-48 md:h-96 mt-[5px] bg-gradient-to-r from-gray-900 via-indigo-950 to-gray-700 text-black md:rounded-b-xl  py-4'>
        <div className='flex w-[70%] mx-auto text-center mt-24  '>
          <p className='text-white font-bold  text-lg md:text-3xl  cursor-pointer' > Create Multiple Choice Questions (MCQs) online from any text using AI. </p>
        </div>
      </div>
      <NavLink to={"/"} className=' text-sm md:text-lg font-semibold hover:text-black text-center bg-emerald-600 text-white hover:bg-zinc-400 rounded-lg mt-4 px-8 py-2  mx-auto '>TRY IT FREE</NavLink>
      <div className=" m-4 md:mx-auto md:m-12 text-xl">
        <h1 className="font-bold bg-neutral-200 px-1 w-44 rounded-md py-1"><span className=" text-emerald-600 ">#</span> HOW TO USE IT</h1>
        <ul className=" m-4 bg-neutral-200 border-emerald-600 border-t-2 p-3 rounded-md">
          <li>1.First Time you have to Signup.</li>
          <li>2.Login with your correct Email and password.</li>
          <li>3.Enter your promt.</li>
          <li>4.Choose one of the options below: either take the test or download the question paper.</li>
        </ul>
      </div>

      <div class=" my-6 grid py-10 justify-items-center text-center m-4">
        <h1 class="text-white justify-stretch px-16 py-1 text-3xl m-6  bg-black rounded-xl mx-auto text-center font-bold">
          WHO USED IT
        </h1>
        <div className=" grid w-full  md:grid-cols-3 justify-center gap-14 md:w-[1200px]  md:mx-auto ">
          {
            data.map((item, index) => (
              <div key={index} className="w-full  rounded-md shadow-sm hover:shadow-2xl   duration-300 bg-slate-300   ">
                <img src={item.image} alt="photo" className=" rounded-t-md" />
                <h3 class="py-2 px-8 text-3xl text-stone-950 font-bold text-center">
                  {item.title}
                </h3>
                <span class="text-stone-950 flex px-6 pb-4">
                  {item.desc}
                </span>
              </div>
            ))
          }

        </div>

      </div>
    </div>
  )
};
export default About;