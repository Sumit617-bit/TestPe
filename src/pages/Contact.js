import React from "react";
import DeveloperList from "../components/common/DeveloperList"
import Tanisha from "../assets/tanisha.jpg"
import Nishant from "../assets/nishant.jpg"
import Shivam from "../assets/pic.jpeg"
import Roshan from "../assets/roshan.jpg"
import { toast } from 'react-hot-toast';
const contact = () => {
  const popup = () => {
    toast.success("Thank you for your feedback")
  }
  return (
    <div className=" sm:mt-24">
          <div class="flex flex-col md:flex-row gap-y-4   md:m-12 space-x-5 m-4 p-4 shadow-xl md:w-[80%] justify-start md:mx-auto">
            <div className="flex mt-16 sm:mt-0  bg-indigo-950 rounded-md md:w-[30%] text-neutral-100  text-lg md:text-3xl font-bold items-center justify-center ">
              <h1>Test  live</h1>
            </div>
            <form className=" md:p-12 md:w-[60%]">
              <div class="grid  gap-5">
                <input
                  type="text"
                  class="border border-gray-500 px-4 py-2 focus:outline-none rounded-md col-span-2 "
                  placeholder="First Name"
                />

                <input
                  type="email"
                  class="border border-gray-500 px-4 py-2 focus:outline-none rounded-md col-span-2"
                  placeholder="Email"
                />
                <input
                  type="tel"
                  class="border border-gray-500 px-4 py-2 focus:outline-none rounded-md col-span-2"
                  placeholder="Phone"
                />
                <textarea
                  cols="10"
                  rows="5"
                  class="border border-gray-500 px-4 py-2 focus:outline-none rounded-md col-span-2"
                  placeholder="Write your message..."
                ></textarea>
              </div>
              <input
                type="submit"
                value="Send Message"
                onClick={popup}
                class="focus:outline-none mt-5 bg-emerald-600 px-4 py-2 rounded-md text-white font-bold w-full"
              />
            </form>
          </div>

      <div class=" ">
        <h1 class=" text-xl md:text-4xl text-center font-bold py-2 mb-4 border-b border-green-900">Meet Our Team</h1>
        <DeveloperList/>
      </div>

      <div class="text-center mt-6 lg:mt-[135px]  ">
        <h1 text-center class="text-center mt-[135px] text-lg md:text-3xl font-bold">Check Out Quiz Fuse Open Source Library</h1>
        <a href="https://github.com/Connect-with-US" target="blank">
          <button class="bg-emerald-600 px-4 py-2 md:py-5 md:px-10 text-lg md:text-xl rounded-full mt-[40px] text-white ">  Github Library</button>
        </a>
      </div>

    </div>
 )

};

export default contact;