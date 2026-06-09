import React from 'react'
import { NavLink } from 'react-router-dom'

const Register = ({onCloseRegister, onCloseLogin}) => {
    const closeAll = () => {
        onCloseLogin;
        onCloseRegister()
    }
  return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onCloseRegister}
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
            onClick={closeAll}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
          >
            &times;
          </button>

          <h2 className="text-2xl font-semibold mb-6">Register</h2>

          <input
            type="text"
            placeholder="Enter Your Name"
            className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-orange-500 mb-6"
          />

          <input
            type="text"
            placeholder="Enter Your Mobile"
            className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-orange-500 mb-6"
          />

          <input
            type="password"
            placeholder="Enter Your Password"
            className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-orange-500 mb-6"
          />

          <input
            type="password"
            placeholder="Re-Enter Your Password"
            className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-orange-500 mb-6"
          />



          <button className="p-4 bg-orange-500 text-white py-3 rounded-full hover:bg-orange-600">
            SUBMIT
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

export default Register
