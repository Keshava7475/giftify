import React from 'react'
import {Route, Routes} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import Login from './pages/Login'
import Navbar from './components/Navbar'
import Checkbalance from './pages/Checkbalance'
import Loadcard from './pages/Loadcard'
import FAQ from './pages/FAQ'
import Blog from './pages/Blog'
import HowItWorks from './pages/HowItWorks'
import Coins from './pages/Coins'
import Offers from './pages/Offers'
import RedeemGiftCard from './pages/RedeemGiftCard'
import AllProducts from './pages/AllProducts'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
      <Navbar />
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/aboutus' element={<About/>}/>
          <Route path='/product/:productId' element={<Product/>}/>
          <Route path='/login' element={<Login/>} />
          <Route path='/checkbalance' element={<Checkbalance />} />
          <Route path='/loadcard' element={<Loadcard />}/>
          <Route path='/faq' element={<FAQ />}/>
          <Route path='/blog' element={<Blog />}/>
          <Route path='/howitworks' element={<HowItWorks />}/>
          <Route path='/offers' element={<Offers/>}/>
          <Route path='/coins' element={<Coins/>} />
          <Route path='/redeemgiftcard' element={<RedeemGiftCard />} />
          <Route path='allproducts' element={<AllProducts />} />
        </Routes>
      <Footer />  

    </>
  )
}

export default App
