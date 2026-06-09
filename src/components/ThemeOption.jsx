import React from 'react'

const ThemeOption = ({image, themeId, onSelect, isActive}) => {
  return (    
    <button
      type="button"
      onClick={() => onSelect(themeId)} 
      className={`cursor-pointer p-2 border ${
        isActive ? "border-black" : "border-gray-300"
      }`}
    >
      <img src={image} alt={themeId} className="w-22 h-16" />
    </button>    
  )
}

export default ThemeOption
