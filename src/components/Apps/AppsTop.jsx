import React, { useRef } from 'react'

const AppsTop = (props) => {
  const setDisplayAppRef = useRef(null);

  const closeApp = () => {
    props.setDisplayApp(false);
  }

  return (
    <>
    <div className='w-full h-[5vh] flex justify-center relative border-3 border-[#353537] border-b-0 rounded-t-2xl bg-[#1B1B1D] items-center px-4'>
      <div className="w-20 h-10 hover: rounded-full absolute left-3 top-1/2 -translate-y-1/2 flex justify-start items-center gap-1.5">
        <div ref={setDisplayAppRef} className="w-3 cursor-pointer h-auto aspect-square bg-[#FF5F56] rounded-full" onClick={closeApp}></div>
        <div className="w-3 cursor-pointer h-auto aspect-square bg-[#FFBD2E] rounded-full"></div>
        <div className="w-3 cursor-pointer h-auto aspect-square bg-[#27C93F] rounded-full"></div>
      </div>
      <h2 className="text-base font-normal text-[#D1D1D2]">{props.appName}</h2>
    </div>
    {/* <div className="w-full h-0.5 bg-amber-50"></div> */}
    </>
  )
}

export default AppsTop
