import React, { useState } from 'react'

import { NavLink } from 'react-router-dom'
import Register from './Register';

const Login = ({onCloseLogin}) => {
  const [openRegister, setOpenRegister] = useState(false)
  return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onCloseLogin}
      />

      {/* Modal */}
      <div className="relative w-225 max-w-full bg-white rounded-lg overflow-hidden shadow-xl flex">
        
        {/* Left Section */}
        <div className="w-1/2 bg-teal-500 text-white p-10 hidden md:block">
          <h3 className="text-xl font-semibold mb-6">Send gift cards</h3>
          <p className="text-sm mb-8">
            Instantly send gift cards to friends and family. Choose from hundreds
            of popular retailers.
          </p>

          <h3 className="text-xl font-semibold mb-6">Add your card</h3>
          <p className="text-sm mb-8">
            Once registered, you can add your gift card to your account.
            Hassle free!
          </p>

          <h3 className="text-xl font-semibold mb-6">Manage from anywhere</h3>
          <p className="text-sm">
            Save your gift cards in your account to track balances and access
            them from your computer or smartphone.
          </p>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-1/2 p-10 relative">
          {/* Close Button */}
          <button
            onClick={onCloseLogin}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
          >
            &times;
          </button>

          <h2 className="text-2xl font-semibold mb-6">Login</h2>

          <input
            type="text"
            placeholder="Enter Your Mobile#"
            className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-orange-500 mb-6"
          />

          
           <div className="flex items-center justify-end">
            
              <button
                  onClick={() => setOpenRegister(true)}
                  
                  className="px-6 py-3 rounded-lg hover:bg-orange-600 cursor-pointer"
              >
                  New to Giftify?{" "} Register
                </button>
           
                {openRegister && <Register onCloseRegister={() => setOpenRegister(false)} onCloseLogin/>}
            </div>
        
         

          <button className="w-full bg-orange-500 text-white py-3 rounded-full hover:bg-orange-600">
            LOGIN
          </button>

          <div className="text-xs text-gray-500 mt-8 text-center">
            This site is protected by reCAPTCHA and the Google Privacy Policy and
            Terms of Service apply.
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
