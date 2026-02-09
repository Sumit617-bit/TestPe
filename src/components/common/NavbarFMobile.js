import React, { useState } from 'react'
import logo from "../../assets/TP.png"
import { SlMenu } from "react-icons/sl";
import { Link, NavLink } from "react-router-dom"
const navbar = [
    {
        title: "HOME",
        path: '/'
    },
    {
        title: "ABOUT",
        path: "/about"
    },
    {
        title: "CONTACT",
        path: '/contact'
    },
]
const NavbarFMobile = () => {
    const [dropdown, setdropdown] = useState(false);
    const handleMenu = () => {
        setdropdown(!dropdown);

    }
    console.log("menu list object ", dropdown)
    return (
        <div className=''>
            <div className=' w-full bg-neutral-100 flex justify-between  sm:hidden fixed  items-center px-4'>
                <Link to="/" className='  '>
                    <img src={logo} alt="Logo" width={40} loading="lazy" className=' rounded-3xl' />
                </Link>
                <SlMenu size={20} onClick={() => handleMenu()} />
            </div>
            {
                dropdown ? (<MeluList />) : (<></>)
            }
        </div>
    )
}

export default NavbarFMobile;



const MeluList = () => {
    const tailwind = ' hover:border-b-indigo-950 lg:hover:border-b-4 hover:border-b-2 hover:bg-zinc-200 p-1 lg:p-2 rounded '
    return (
        <div className="sm:hidden   mr-0 ml-[80%] fixed mt-14 z-[1000] rounded-lg overflow-auto  backdrop-brightness-50">
            <nav className=' flex w-full justify-end' >
                <ul className='bg-neutral-200 px-3  py-4 '>
                    {
                        navbar.map((item, index) => (
                            <li key={index} className='grid grid-row justify-items-start text-black'>
                                <NavLink exact activeClassName="active-link" className={`${tailwind} my-4 `} to={`${item.path}`}> {item.title}</NavLink>
                            </li>
                        ))
                    }
                </ul>
            </nav>
        </div>
    )
}