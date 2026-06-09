import React from 'react'
import { assets } from '../assets/assets'

const PersonalUse = () => {
  return (
    <div className='p-5'>
      <p className='text-center mt-5 font-bold text-2xl'>Add Gift Card to your account</p>
      <div className='flex flex-col sm:flex-row flex-around'>
        <div className='flex flex-col justify-center items-center'>
            <img src={assets.personalGift} className='w-12 m-3' alt="" />
            <p>If you want to print or forward this Email gift card with an attractive template,
                 please select the 'Send as a Gift' option</p>
        </div>

        <div className='flex flex-col justify-center items-center'>
            <img src={assets.wallet} className='w-12 m-3' alt="" />
            <p>If you want to print or forward this Email gift card with an attractive template,
                 please select the 'Send as a Gift' option</p>
        </div>

        <div className='flex flex-col justify-center items-center'>
            <img src={assets.secureTick} className='w-12 m-3' alt="" />
            <p>If you want to print or forward this Email gift card with an attractive template,
                 please select the 'Send as a Gift' option</p>
        </div>
            
      </div>
      <div className='flex items-center justify-center'>
        <button className='bg-amber-400 text-white rounded-xl p-2 mt-5 justify-center cursor-pointer'>Pay Now</button>
      </div>
      
    </div>
  )
}

export default PersonalUse
