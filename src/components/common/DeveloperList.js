import React from 'react';
import roshan from "../../assets/roshan.jpg";
import nishant from "../../assets/nishant.jpg";
import tanisha from "../../assets/tanisha.jpg";
import pic from "../../assets/pic.jpeg";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";

const DeveloperListData = [
    {
        name: "Roshan",
        image: roshan,
        linkedinUrl: 'https://www.linkedin.com/in/roshan-kr-11070b1a3/',
        gitHubUrl: 'https://github.com/RoshanAnsy',
    },
    {
        name: "Shivam",
        image: pic,
        linkedinUrl: 'https://www.linkedin.com/in/shivam-kumar-gaurav-6479561bb/',
        gitHubUrl: 'https://github.com/ShivamShroff',
    },
    {
        name: "Nishant",
        image: nishant,
        linkedinUrl: 'https://www.linkedin.com/in/nishant-kumar-a52a6a1b2/',
        gitHubUrl: 'https://github.com/Dataworld123',
    },
    {
        name: "Tanisha",
        image: tanisha,
        linkedinUrl: 'https://www.linkedin.com/in/tanisha-singh-198153221/',
        gitHubUrl: 'https://github.com/Tanishasingh537',
    },
];

const DeveloperList = () => {
    const iconStyle = 'hover:fill-teal-600 hover:scale-125 duration-200  rounded';
    return (
        <div className='w-full h-auto  justify-start items-center '>
            <div className='flex justify-center gap-x-8'>
                {DeveloperListData.map((item, index) => (
                    <div key={index} className='flex flex-col items-center p-6 border rounded-lg shadow-lg'>
                        <img src={item.image} alt={item.name}   className='border contrast-125 rounded-full p-1 bg-zinc-300 object-cover w-44 h-44' />
                        <h1 className='m-2 font-bold text-center'>{item.name}</h1>
                        <div className='flex space-x-4'>
                            <a href={item.linkedinUrl} target='_blank' rel="noopener noreferrer">
                                <CiLinkedin size={22} className={iconStyle} />
                            </a>
                            <a href={item.gitHubUrl} target='_blank' rel='noopener noreferrer'>
                                <FaGithub size={18} className={iconStyle} />
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DeveloperList;
