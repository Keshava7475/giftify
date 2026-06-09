import React from 'react'
import { assets } from '../assets/assets'
import PersonalUse from '../components/PersonalUse'

const Loadcard = () => {
  return (
    <>
     <div className='flex justify-start bg-white'>
        <p className='text-amber-400 text-xl font-semibold ml-6 py-6'>Load Gift Card</p>
      </div>
      <div className='flex flex-col justify-center items-center sm:flex-row  sm:justify-around p-2 bg-gray-200'>
        <div className='w-full sm:w-1/4'>
          <p className='ml-2 text-xl mb-2'>Load Your Gift Card</p>
          <img src={assets.loadcard} alt="" />
        </div>
        <div className='w-full sm:w-3/4 m-4 flex flex-col justify-center'>
          <div className='mt-2 w-full sm:w-1/2'>
            <p>Enter Denomination</p>
            <input type="text" className='border-b mt-2 w-full' placeholder='Amount' required/>
            <p className='text-end text-gray-400 text-xs'>Min:100-Max:10,000</p>
          </div>
          <h3 className='py-6 font-bold'>Card Details</h3>
          <div className='mt-4 mb-4 w-full sm:w-1/2'>
            <p>Enter Gift Card Number</p>
            <input type="text" className='border-b mt-2 w-full' placeholder='Gift Card Number' required/>
            
          </div>
          <div className='mt-4 mb-4 w-full sm:w-1/2'>
            <p>Re-Enter Gift Card Number</p>
            <input type="text" className='border-b mt-2 w-full' placeholder='Gift Card Number' required/>
          </div>
        </div>
      </div>
      <PersonalUse />
    </>
  )
}

export default Loadcard
