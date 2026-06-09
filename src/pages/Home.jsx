import React from 'react'

import BannerCarousel from '../components/BannerCarousel'
import HotProducts from '../components/HotProducts'
import LatestCollection from '../components/LatestCollection'
import BasicInfo from '../components/BasicInfo'


const Home = () => {
  return (
    <div>
      <BannerCarousel />
      <HotProducts />
      <LatestCollection />
      <BasicInfo />
    </div>
  )
}

export default Home
