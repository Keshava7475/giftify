import React from 'react'


const ProductDetails = (name, image, validity) => {

    
  return (
    <>
        <div className='flex flex-col justify-start p-2'>
            <p className='text-base'>{name}</p>
            <p><span>Validity:</span>{validity}</p>
            <img className='hover:scale-110 trasition ease-in-out' src={image} alt="" />
        </div>
    </>
  )
}

export default ProductDetails
