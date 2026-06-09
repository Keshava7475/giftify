import React, { useState } from 'react'
import Login from './Login';

const Checkbalance = () => {
  const [openLogin, setOpenLogin] = useState(false);
  return (
    <>
    <div className='flex justify-center'>
        <div className='bg-amber-200 w-full sm:w-3/4 flex justify-around items-center p-4 rounded-2xl'>
        <p>Please login to see the balance of gift cards already added to your account</p>
        <div className="flex items-center justify-center">
          <button
            onClick={() => setOpenLogin(true)}
            className="p-3 bg-orange-500 text-white rounded-lg cursor-pointer"
          >
            Login
          </button>

          {openLogin && <Login onCloseLogin={() => setOpenLogin(false)} />}
        </div>
        
      </div>
    </div>

    <div className='flex flex-col items-center justify-center mt-5 mb-5'>
      <div className='flex flex-col justify-center items-start mt-5'>
        <h3 className='text-xl font-semibold'>Check Your Balance</h3>
        <p className='text-sm'>To view your card balance enter the 16 digit card number and the 6 digit security code(PIN) on the back of your gift card.</p>
      </div>

      <div className='w-full sm:w-3/4 m-4 flex flex-col items-center justify-center'>
         
          <h3 className='py-6 font-bold'>Card Details</h3>
          <div className='mt-4 mb-4 w-full sm:w-1/2'>
            <p>Enter Gift Card Number</p>
            <input type="text" className='border-b mt-2 w-full' placeholder='Gift Card Number' required/>
            
          </div>
          <div className='mt-4 mb-4 w-full sm:w-1/2'>
            <p>Enter PIN</p>
            <input type="text" className='border-b mt-2 w-full' placeholder='Enter PIN' required/>
          </div>
        </div>

        <button className='bg-amber-500 text-white p-3 cursor-pointer rounded-2xl'>Check Balance</button>
    </div>
    
    
      
    </>
  )
}

export default Checkbalance
