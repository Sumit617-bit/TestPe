
import React from 'react';
import logo from '../../assets/TP.png'
const shareData = [{ title: "Home" }, { title: "About" }, { title: "Contact" }]
const shareData2 = [{ title: "Take Test" }, { title: "Download paper" }, { title: "Test your skill" }]
const shareData3 = [{ title: "contact" }, { title: "FAQs" }]
const Footer = () => {

    return (
        <div className=' mx-4 my-14 md:m-12 md:mb-24 '>
            <div className='flex justify-end h-96 to-90% lg:h-72 w-full mx-auto border-t-4 border-l-4 rounded-3xl border-teal-400 text-black shadow-2xl bg-neutral-100'>

                <div className=' h-[410px]  lg:h-80 w-full  border-r-4 border-b-4 rounded-2xl border-red-200  '
                >

                    <div className='    h-2  w-11/12 mx-auto  border-t-4 rounded-3xl border-amber-950  '
                    >
                        <div className='grid grid-cols-2 lg:grid-cols-4 items-center md:w-9/12 mt-8 justify-items-center'>
                            <div className=' '>
                                <p className='text-xl  w-full mb-6 font-semibold brightness-100 border-amber-950 '>QuizFuse</p>
                                {
                                    shareData.map((item, index) => (
                                        <p key={index} className='text-sm font-semibold m-2'>{item.title}</p>
                                    ))
                                }


                            </div>
                            <div>
                                <p className='text-xl  w-full mb-6 font-semibold brightness-100 border-amber-950 '>Service</p>
                                {
                                    shareData2.map((item, index) => (
                                        <p key={index} className='text-sm font-semibold m-2'>{item.title}</p>
                                    ))
                                }
                            </div>
                            <div>
                                <p className='text-xl w-full mb-6 font-semibold brightness-100 border-amber-950 '>Helpful Links</p>
                                {
                                    shareData3.map((item, index) => (
                                        <p key={index} className='text-sm font-semibold m-2'>{item.title}</p>
                                    ))
                                }
                            </div>

                            <div className='' >
                                <p className='text-xl w-full mb-6 font-semibold brightness-100 border-amber-950 ' />
                                <img className=' text-sm w-12 h-12 rounded-2xl' src={logo} sizes={10} />
                                <p>All privacy reserved under MIT license@2024.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>


    )
}



export default Footer;


