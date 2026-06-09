import React, { useContext } from 'react'
import { Link } from 'react-router-dom'


const ProductItem = ({id, image, name, offer}) => {
  return (
    <Link className='cursor-pointer text-gray-400' to={`/product/${id}`}>
        <div className='overflow-hidden'>
            <div className='relative w-auto h-30 sm:w-100 sm:h-55'>
                <img className='hover:scale-110 trasition ease-in-out' src={image} alt="" />
               <p className='absolute bg-green-400 text-white bottom-3 p-3 text-sm rounded-tl-xl rounded-br-xl text-center leading-4'>{offer}</p>
            </div>
        </div>
        <p className='pt-3 pb-1 text-base'>{name}</p>
    </Link>
  )
}

export default ProductItem
