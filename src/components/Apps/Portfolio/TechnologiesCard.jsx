import React from 'react'

const TechnologiesCard = (props) => {
  return (
    <div className="w-fit h-auto flex justify-center items-center bg-[#eaeaff] gap-3 rounded-lg px-4 py-2">
        {props.icon}
      <h3 className="text-sm font-medium">{props.name}</h3>
    </div>
  )
}

export default TechnologiesCard
