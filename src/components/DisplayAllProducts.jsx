import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'

const DisplayAllProducts = () => {
    const { gifts } = useContext(ShopContext)
    const [hotProducts, setHotProducts] = useState([])
    
    useEffect(()=>{
        setHotProducts(gifts)
    },[])

  return (
    <>
    <div className='flex justify-center'>
    <div className='mt-4 w-3/4'>

        {/* RENDERING PRODUCTS */}

        <div className='grid grid-cols-2 sm:grid-cols-3 gap-4 gap-y-6 m-1'>
            {
                hotProducts.map((item, index)=>(
                    <ProductItem key={index} id={item._id} name={item.name} image={item.image} offer={item.offer}/>
                ))
            }
            
        </div>
    </div>
    </div>
    </>
  )
}

export default DisplayAllProducts
