import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid sm:grid-cols-2'>
        <div className='m-2 p-3'>
          <img src={assets.Giftify} alt="" className='m-2'/>
        </div>
        <div className='m-2 flex justify-center items-center'>
          <h1>One Stop Solution for all your Gift Cards</h1>
        </div>
      </div>
      <div className='flex flex-col justify-center items-center m-2 p-2'>
        <div>
          <p className='text-center'>We Have got all the gift cards available with just few clicks away</p>
        </div>
      </div>
    </div>
  )
}

export default About
