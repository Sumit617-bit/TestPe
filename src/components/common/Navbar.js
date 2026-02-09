import React from 'react'
import logo from "../../assets/TP.png"
import {Link} from "react-router-dom"
import { FiLogIn } from "react-icons/fi";
import { useSelector } from 'react-redux';
import { FiUser } from "react-icons/fi";
import { NavLink } from 'react-router-dom';

const navbar=[
    {
        title:"HOME",
        path:'/'
    },
    {
        title:"ABOUT",
        path:"/about"
    },
    {
        title:"CONTACT",
        path:'/contact'
    },
]

const Navbar = () => {
    const tailwind=' hover:border-b-indigo-950 lg:hover:border-b-4 hover:border-b-2 hover:bg-zinc-200 p-1 lg:p-2 rounded'
    const authdata=useSelector(state=>state.auth.token)

    
  return (

    <div className='md:flex justify-center hidden    md:gap-x-24  h-12 lg:h-16 w-full lg:w-[50%] lg:mx-auto sm:rounded-xl  lg:rounded-full  bg-neutral-100 border font-semibold py-[2px] items-center fixed  left-0 right-0 top-2 lg:top-3 text-gray-500'>
    {/* <DropdownMenuRadioGroupDemo/> */}

    
        <Link to="/" className='  '> 
            <img src={logo}  alt="Logo" width={60} height={60} loading="lazy" className='p-2  text-sm sm:rounded-3xl '/>
        </Link>
        <nav className='' >
            <ul className='flex gap-4 '>
            {
                navbar.map((item,index)=>(
                <li key={index}>
                   <NavLink exact activeClassName="active-link" className={`${tailwind} `} to={`${item.path}`}> {item.title}</NavLink>
                </li>
                ))
            }
            </ul>
        </nav>
        
        {/* Login   */}
        <div className=' hidden  md:flex ml-5 mr-3 gap-3'>
            { 
                authdata? (<FiUser size={35} className=' stroke-2 stroke-indigo-900 border-[2px] rounded-full p-1'/>):
                (<NavLink to="/login" className=' hover:scale-105 hover:shadow-2xl  p-2 rounded'>
                    <button className='flex gap-2 items-center'>
                        LOGIN<span><FiLogIn/></span>
                    </button>
                </NavLink>)
            }
        </div>
    </div>
  )
}

export default Navbar;

