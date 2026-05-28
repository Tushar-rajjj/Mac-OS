import React from 'react'
import { Search } from 'lucide-react'

function LeftWidget() {
  return (
    <div className='w-[18%] h-full flex flex-col items-start justify-start p-4 py-10'>
      <div className="top w-full h-auto p-2 flex items-center justify-center gap-2 bg-[#ffffff5e] backdrop-blur-2xl rounded-2xl cursor-text">
        <Search size={20}/>
        <input className='border-none outline-none' type="Search" placeholder='Search'/>
      </div>
      <div className="bottom"></div>
    </div>
  )
}

export default LeftWidget
