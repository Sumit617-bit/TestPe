import React from 'react'

const StripStyle = ({value,value1}) => {
  return (
    <div className={`grid  h-6 md:h-12 w-full lg:w-[99%] mx-auto justify-items-center  mb-3 place-items-center    
    bg-zinc-200  rounded-${value1?(value1):("t-full")}
      text-black text-sm md:text-xl text-center font-semibold`}>
    <p >{value}</p>
    
  </div>
  )
}

export default StripStyle;
