import React, { useContext } from 'react'

import { ShopContext } from '../context/ShopContext'
import Discounts from '../components/Discounts'

const Offers = () => {

  const {exclusiveOffers} = useContext(ShopContext)

  return (
    
      exclusiveOffers.map((item, index)=>(
        <Discounts 
          key={index}
          offerName={item.offerName}
          upiDiscount={item.upiDiscount}
          upiCode={item.upiCode}
          cardDiscount={item.cardDiscount}
          cardCode={item.cardCode}
          discountImage={item.discountImage}
        />
      ))
    
  )
}

export default Offers

/* offerName, upiDiscount, upiCode, cardDiscount, cardCode, discountImage */