import React from 'react'


const Discounts = ({offerName, upiDiscount, upiCode, cardDiscount, cardCode, discountImage}) => {
  return (
    <>
        <div className='bg-gray-100 m-3 shadow p-3'>
            <div className='flex flex-col items-center justify-center gap-4 sm:flex-row'>
                <div>
                    <img src={discountImage} className='w-64' alt="" />
                </div>
                
                <div>
                    <p className='text-2xl font-bold'>
                        flat {upiDiscount}%OFF on purchase of {offerName}
                    </p>
                    <p className='font-style: italic text-gray-400'>USE CODE: {upiCode}</p>
                    <h1>Terms & Conditions</h1>
                    <ol className='list-decimal pl-5 space-y'>
                        <li className='text-xs'>
                            This offer is valid only on purchase of {offerName}
                        </li>
                        <li className='text-xs'>
                            Use code {upiCode} to avail flat {upiDiscount}% off. Applicable on payment via UPI.
                        </li>
                        <li className='text-xs'>
                            Use code {cardDiscount} to avail flat {cardCode}% off. Applicable on payment via Debit Card, Credit Card, UPI & Net Banking.
                        </li>
                        <li className='text-xs'>
                            The brands available under the offer, and the offer in its entirety can be withdrawn on any day, and at any time, without any prior intimation.
                        </li>
                    </ol>
                </div>
            </div>
        </div>
    </>
  )
}

export default Discounts
