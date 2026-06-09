import React from 'react'

const TabItem = ({image, tabId, isActive, onSelect}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(tabId)} 
      className={`cursor-pointer p-2 border ${
        isActive ? "border-black" : "border-gray-300"
      }`}
    >
      <img src={image} alt={tabId} className="w-24 h-16" />
    </button>
   /*  <div className='flex flex-row gap-2 mb-2'>
      <img src={image} alt="" className='w-32 m-1 cursor-pointer' />
    </div> */
  )
}

export default TabItem
