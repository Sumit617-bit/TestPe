import React from 'react'
import frameImage from "../assets/frame.png"
import SignupForm from './SignupForm'
import LoginForm from './LoginForm'
import { useSelector } from 'react-redux';

const Template = ({ title, desc1, desc2, image, formtype }) => {

    const loading = useSelector(state => state.auth.loading)
    // console.log("this is redux data ", loading)
    return (
        <div className=' sm:mt-32  mx-4'>
            {
                loading ? (<p className='text-black w-full h-screen items-center text-3xl font-bold'>Loading......</p>) :
                    (
                        <div className='grid bg-neutral-100 rounded-2xl md:grid-cols-2 justify-center w-full mb-2  sm:mt-3 md:bg-white ml-1 mr-1'>

                            <div className='mt-16 sm:mt-0 text-black flex flex-col justify-center items-center sm:p-4 text-sm w-full mx-auto rounded uppercase font-semibold text-[16px]'>
                                <h1 className='bg-green-700 text-white rounded-lg w-11/12 mx-auto text-center p-2' >{title}</h1>
                                <p className='flex flex-col items-center gap-4 mb-4'>
                                    <span>{desc1}</span>
                                    <span>{desc2}</span>
                                </p>
                                {
                                    formtype === "signup" ? (<SignupForm />) : (<LoginForm />)
                                }

                            </div>

                            <div className=' hidden overflow-hidden  md:grid items-center justify-items-center w-full '>

                                <img src={image}
                                    alt="Students"
                                    width={558}
                                    height={300}
                                    loading="lazy"
                                    className=' rounded-3xl  object-fill'
                                />
                            </div>

                        </div>
                    )

            }
        </div>

    )
}

export default Template;
