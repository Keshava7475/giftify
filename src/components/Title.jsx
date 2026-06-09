import React from 'react'

const Title = ({text1, text2}) => {
  return (
    <div className='flex ml-3 gap-2 items-center mb-2'>
      <p className='text-gray-500'>{text1} <span className='text-gray-700 font-medium'>{text2}</span></p>

    </div>
  )
}

export default Title
