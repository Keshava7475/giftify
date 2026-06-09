import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'


const LatestCollection = () => {
    const {gifts, search} = useContext(ShopContext)
    const [latestProducts, setLatestProducts] = useState([])

    const filteredProducts = search
    ? gifts.filter((gift) =>
        gift.name.toLowerCase().includes(search.toLowerCase())
        )
    : [];

    useEffect(()=>{
        const latestCards = gifts.filter((item)=>(item.latest))
        setLatestProducts(latestCards.slice(0,5))
        
    },[])
  return (
    <div className='flex justify-center'>
      <div className='mt-4 w-3/4'>
        <div className='flex text-center py-8 text-3xl'>
            <Title text1={'LATEST'} text2={'CHARTBUSTERS'}/>
        </div>

        {/* RENDERING PRODUCTS */}

        <div className='grid grid-cols-2 sm:grid-cols-3 gap-4 gap-y-6 m-1'>
            {
                 filteredProducts.length > 0 ? 
                (filteredProducts.map((item, index)=>(
                <ProductItem key={index} id={item._id} offer={item.offer} name={item.name} image={item.image} />
            )) )
            :
                latestProducts.map((item, index)=>(
                    <ProductItem key={index} id={item._id} name={item.name} image={item.image} offer={item.offer} />
                ))
            }
        </div>
      </div>
    </div>
  )
}

export default LatestCollection
