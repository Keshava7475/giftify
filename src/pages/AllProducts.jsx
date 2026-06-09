import React, { useContext, useEffect, useState } from 'react'
import DisplayAllProducts from '../components/DisplayAllProducts'
import { ShopContext } from '../context/ShopContext'
import ProductItem from '../components/ProductItem'
import NoProductsFound from '../components/NoProductsFound'

const AllProducts = () => {
    const {gifts, search} = useContext(ShopContext)
    const [filterProducts, setFilterProducts] = useState([])
 

    const toggleCategory = (e) => {
        
        if (e.target.value === "All") {
            setFilterProducts(gifts)
        }else{
            let filtered = gifts.filter(each => each.category === e.target.value)
            setFilterProducts(filtered)
        }
        

    }

   const filteredProducts = gifts.filter(gift =>
    gift.name.toLowerCase().includes(search.toLowerCase())
    );

    useEffect(()=>{
        setFilterProducts(gifts)
    },[])


    return(
    <>
    <div>
        <p className='ml-2'>SELECT CATEGORY</p>
        <select className='border-2 ml-4 mb-4 border-gray-400 p-2 cursor-pointer' onChange={toggleCategory}>
            <option value="All">SELECT</option>
            <option value="Medicine">Medicine</option>
            <option value="Fashion">Fashion</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Fitness">Fitness</option>
        </select>
    </div>

    {/*MAPPING THE PRODUCTS */}

    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 gap-y-6 m-4'>
        
        {   search ? (
            filteredProducts.length > 0 ?

            (filteredProducts.map((item, index)=>(
                <ProductItem key={index} id={item._id} offer={item.offer} name={item.name} image={item.image} />
            )) )
            : 

            <NoProductsFound /> ) :

    

            (filterProducts.map((item, index)=>(
                <ProductItem key={index} id={item._id} offer={item.offer} name={item.name} image={item.image} />
            )))
        }
    </div>
    </>
    
  )
}

export default AllProducts
