import React from 'react'
import TopLeftControlPannel from './TopLeftControlPannel'
import TopRightControlPannel from './TopRightControlPannel'

function TopControlPannel() {
  return (
    <div className='w-full h-auto flex justify-between gap-x-3 pt-4'>
      <TopLeftControlPannel/>
      <TopRightControlPannel/>
    </div>
  )
}

export default TopControlPannel
