import React from 'react';
import TestPage from './Questions';
const DownloadPage = (id) => {

const handle=()=>{
    window.print();
           
}

  return (
    <div>
      <TestPage  />
      <div className='flex justify-center m-14'>
      <button onClick={()=>handle()}  className='w-48 p-3 text-center font-semibold  text-black rounded  bg-emerald-400 hover:border-emerald-400 hover:border-[1px] hover:bg-neutral-50 duration-200'>Download PDF</button>
      </div>
    </div>
  );
};

export default DownloadPage;
