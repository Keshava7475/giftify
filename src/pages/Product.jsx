import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import CardOptions from '../components/CardOptions'
import PersonalUse from '../components/PersonalUse'

const Product = () => {

    const { productId }= useParams()
    const {gifts} = useContext(ShopContext)
    const [purchaseType, setPurchaseType] = useState("gift");
    const [deliveryMode, setDeliveryMode] = useState("both")

    const [form, setForm] = useState({
      name: "",
      email: "",
      mobile: "",
      message: "",
    });

    const [errors, setErrors] = useState({});

    const productData = gifts.find(item => item._id === productId);

    const handleChange = (e) => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validate = () => {
      const newErrors = {};
      if (!form.name) newErrors.name = "Name is required.";
      if (!form.email) newErrors.email = "Email is required.";
      if (!form.mobile) newErrors.mobile = "Mobile Number is required"
      return newErrors;
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      const validationErrors = validate();
      setErrors(validationErrors);

      if (Object.keys(validationErrors).length === 0) {
        console.log("Form submitted", form);
      }
    };
    
  return (
    <>
      <div>
        <h1 className='p-2 text-amber-500 font-bold text-xl text-decoration-line: underline'>E-Gift Card</h1>
      </div>
      <div className='bg-gray-100 flex flex-col sm:flex-row justify-center sm:justify-around sm:grid grid-cols-3'>
        {/*RENDERING PRODUCT DATA */}
        <div className='flex flex-col justify-start p-2 m-2 order-1 sm:order-1'>
            <h1 className='text-2xl font-sans'>{productData.name}</h1>
            <p className='text-xs mb-3'>{`Validity: ${productData?.validity}`}</p>
            <img className='hover:scale-110 trasition ease-in-out sm:h-3/4 sm:w-3/4' src={productData.image} alt="" />
        </div>

        {/*  GIFT CARD DENOMINATIONS */}
        <div className='flex flex-col justify-start p-2 m-2 w-full order-3 sm:order-2'>
          <div className='mt-2'>
            <p>Enter Denomination</p>
            <input type="text" className='border-b mt-2 w-full' placeholder='Amount' required/>
            <p className='text-end text-gray-400 text-xs'>Min:100-Max:10,000</p>
          </div>
          <div className='mt-4 mb-4'>
            <input type="text" className='border-b mt-2 w-full' placeholder='Quantity' required/>
            <p className='text-end text-gray-400 text-xs'>Min:1-Max:10</p>
          </div>
          <div className='mt-6'>
            <p className='font-bold text-shadow-md'>Delivery Options:</p>
            <div>
              <input type="radio"
               id='sendasgift'
               name="purchaseType"
               value="gift"
               checked={purchaseType === "gift"}
               onChange={(e) => setPurchaseType(e.target.value)}
              />
              <label htmlFor="sendasgift" className='cursor-pointer'>Send As Gift</label>
            </div>
            <div>
              <input type="radio"
               id='personal'
               name="purchaseType"
                value="personal"
                checked={purchaseType === "personal"}
                onChange={(e) => setPurchaseType(e.target.value)}
              />
              <label htmlFor="personal" className='cursor-pointer'>Add to My Account(Personal Use)</label>
            </div>
            
          </div>
        </div>

        {/* OFFERS SECTION */}

        <div className='p-2 m-2 w-full order-2 sm:order-3'>
          <div className='flex gap-2 items-center mb-3'>
            <p className='font-bold'>OFFERS</p>
            <p className='block w-full h-px bg-gray-300'></p>
          </div>
          <div className='flex gap-2'>
            <span>🏷️</span>
            <p>Flat 4% OFF | Applicable on UPI Payments | USE CODE: <span className='text-amber-400'>Giftify4</span><span onClick={() => navigator.clipboard.writeText("giftify4")} className='cursor-pointer' >📋</span></p>
          </div>
          <div className='flex gap-2 mt-4'>
            <span>🏷️</span>
            <p>Flat 2% OFF | Applicable on Credit and Debit Cards | USE CODE: <span className='text-amber-400'>Giftify2</span><span onClick={() => navigator.clipboard.writeText("giftify4")} className='cursor-pointer' >📋</span></p>
          </div>
          <div className='flex gap-2 items-center mb-3 mt-3'>
            <p className='font-bold'>COINS</p>
            <p className='block w-full h-px bg-gray-300'></p>
          </div>
           <div className='flex gap-2 mt-4'>
            <span>🏷️</span>
            <p>Coins will be available soon</p>
          </div>
        </div>
      </div>

      {
        purchaseType === "gift" ? 
         <div>
     
        {
      <CardOptions name={productData.name} image={productData.image}/>
    }
       <p className='p-2 mt-3 font-bold'>Delivery Mode</p>
        <div className='flex gap-2 p-2'>
          <div>
              <input type="radio"
               id='sms'
               name="deliveryMode"
               value="sms"
               checked={deliveryMode === "sms"}
               onChange={(e) => setDeliveryMode(e.target.value)}
              />
              <label htmlFor="sms" className='cursor-pointer'>SMS</label>
            </div>
            <div>
              <input type="radio"
               id='email'
               name="deliveryMode"
                value="email"
                checked={deliveryMode === "email"}
                onChange={(e) => setDeliveryMode(e.target.value)}
              />
              <label htmlFor="email" className='cursor-pointer'>Email</label>
            </div>
            <div>
              <input type="radio"
               id='both'
               name="deliveryMode"
                value="both"
                checked={deliveryMode === "both"}
                onChange={(e) => setDeliveryMode(e.target.value)}
              />
              <label htmlFor="both" className='cursor-pointer'>Both</label>
            </div>
        </div>

    {/* DELIVERY DETAILS VIA SMS */}

    {
      deliveryMode === "sms" && (
        <form onSubmit={handleSubmit} className="w-full p-2">
      <h2 className="text-lg font-semibold mb-6">Gifting Details</h2>

      {/* Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Receiver Name */}
        <div>
          <label className="text-sm text-gray-500">
            Receiver&apos;s Name
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border-b border-gray-300 focus:outline-none py-1"
          />
          {errors.name && (
            <p className="text-xs text-red-500 mt-1">{errors.name}</p>
          )}
        </div>


        {/* Receiver Mobile */}
        <div>
          <label className="text-sm text-gray-500">
            Receiver&apos;s Mobile Number
          </label>
          <input
            type="tel"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            className="w-full border-b border-gray-300 focus:outline-none py-1"
          />

          <div className="flex justify-between">
            {errors.mobile ? (
              <p className="text-xs text-red-500 mt-1">
                {errors.mobile}
              </p>
            ) : (
              <span />
            )}
            <span className="text-xs text-gray-400 mt-1">
              Will be delivered to this id via SMS
            </span>
          </div>
        </div>
      </div>

      {/* Message */}
      <div className="mt-10">
        <label className="text-sm text-gray-500">
          Message for Receiver
        </label>
        <textarea
          name="message"
          maxLength={200}
          value={form.message}
          onChange={handleChange}
          className="w-full border-b border-gray-300 focus:outline-none resize-none py-1"
        />
        <p className="text-xs text-gray-400 text-right mt-1">
          {200 - form.message.length} characters left
        </p>
      </div>

      <button className='bg-amber-500 text-white rounded-2xl p-2 cursor-pointer'>
        Pay Now
      </button>
    </form>
      )
    }

    {/* DELIVERY DETAILS VIA EMAIL */}

    {
      deliveryMode === "email" && (
        <form onSubmit={handleSubmit} className="w-full p-2">
      <h2 className="text-lg font-semibold mb-6">Gifting Details</h2>

      {/* Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Receiver Name */}
        <div>
          <label className="text-sm text-gray-500">
            Receiver&apos;s Name
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border-b border-gray-300 focus:outline-none py-1"
          />
          {errors.name && (
            <p className="text-xs text-red-500 mt-1">{errors.name}</p>
          )}
        </div>

        {/* Receiver Email */}
        <div>
          <label className="text-sm text-gray-500">
            Receiver&apos;s Email
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border-b border-gray-300 focus:outline-none py-1"
          />
          <div className="flex justify-between">
            {errors.email ? (
              <p className="text-xs text-red-500 mt-1">
                {errors.email}
              </p>
            ) : (
              <span />
            )}
            <span className="text-xs text-gray-400 mt-1">
              Will be delivered to this id via Email
            </span>
          </div>
        </div>
        </div>  


      {/* Message */}
      <div className="mt-10">
        <label className="text-sm text-gray-500">
          Message for Receiver
        </label>
        <textarea
          name="message"
          maxLength={200}
          value={form.message}
          onChange={handleChange}
          className="w-full border-b border-gray-300 focus:outline-none resize-none py-1"
        />
        <p className="text-xs text-gray-400 text-right mt-1">
          {200 - form.message.length} characters left
        </p>
      </div>

      <button className='bg-amber-500 text-white rounded-2xl p-2 cursor-pointer'>
        Pay Now
      </button>
    </form>
    

      )
    }

    {/* DELIVERY DETAILS VIA BOTH OPTIONS */}

    {
      deliveryMode === "both" && (
        <form onSubmit={handleSubmit} className="w-full p-2">
      <h2 className="text-lg font-semibold mb-6">Gifting Details</h2>

      {/* Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Receiver Name */}
        <div>
          <label className="text-sm text-gray-500">
            Receiver&apos;s Name
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border-b border-gray-300 focus:outline-none py-1"
          />
          {errors.name && (
            <p className="text-xs text-red-500 mt-1">{errors.name}</p>
          )}
        </div>

{/* Receiver Email */}
        <div>
          <label className="text-sm text-gray-500">
            Receiver&apos;s Email
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border-b border-gray-300 focus:outline-none py-1"
          />
          <div className="flex justify-between">
            {errors.email ? (
              <p className="text-xs text-red-500 mt-1">
                {errors.email}
              </p>
            ) : (
              <span />
            )}
            <span className="text-xs text-gray-400 mt-1">
              Will be delivered to this id via Email
            </span>
          </div>
        </div>

{/* Receiver Mobile */}
        <div>
          <label className="text-sm text-gray-500">
            Receiver&apos;s Mobile Number
          </label>
          <input
            type="tel"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            className="w-full border-b border-gray-300 focus:outline-none py-1"
          />

          <div className="flex justify-between">
            {errors.mobile ? (
              <p className="text-xs text-red-500 mt-1">
                {errors.mobile}
              </p>
            ) : (
              <span />
            )}
            <span className="text-xs text-gray-400 mt-1">
              Will be delivered to this id via SMS
            </span>
          </div>
        </div>
      </div>

      {/* Message */}
      <div className="mt-10">
        <label className="text-sm text-gray-500">
          Message for Receiver
        </label>
        <textarea
          name="message"
          maxLength={200}
          value={form.message}
          onChange={handleChange}
          className="w-full border-b border-gray-300 focus:outline-none resize-none py-1"
        />
        <p className="text-xs text-gray-400 text-right mt-1">
          {200 - form.message.length} characters left
        </p>
      </div>

      <button className='bg-amber-500 text-white rounded-2xl p-2 cursor-pointer'>
        Pay Now
      </button>
    </form>
    

      )
    }    
      </div>
        : <PersonalUse />
      }
      

    </>
  )
}

export default Product