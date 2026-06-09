import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'

const HotProducts = () => {
    const { gifts, search } = useContext(ShopContext)

    
    const filteredProducts = search
    ? gifts.filter((gift) =>
        gift.name.toLowerCase().includes(search.toLowerCase())
        )
    : [];

    console.log(filteredProducts);
    

    const hotProducts = gifts.slice(3,9)
    console.log(hotProducts);
    

  return (
    <>
    <div className='flex justify-center'>
    <div className='mt-4 w-3/4'>
        <div className='flex text-center py-8 text-3xl'>
            <Title text1={'HOT DEALS'} text2={'AND BEST SELLERS'}/>
        </div>

        {/* RENDERING PRODUCTS */}

        <div className='grid grid-cols-2 sm:grid-cols-3 gap-4 gap-y-6 m-1'>
            {
                filteredProducts.length > 0 ? 
                (filteredProducts.map((item, index)=>(
                <ProductItem key={index} id={item._id} offer={item.offer} name={item.name} image={item.image} />
            )) )
            : 
            
                hotProducts.map((item, index)=>(
                    <ProductItem key={index} id={item._id} name={item.name} image={item.image} offer={item.offer}/>
                ))
             } 
            
        </div>
    </div>
    </div>
    <div className='flex justify-center'>
        <Link to={'/allproducts'}>
            <button className='bg-amber-400 text-white border-0 rounded-xl cursor-pointer p-3 mt-4'>View More</button>
        </Link>    
    </div>
    
    </>
  )
}

export default HotProducts
