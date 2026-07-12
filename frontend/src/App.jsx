import React, { useContext, useState } from 'react'
import Navbar from './components/NavBar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home/Home'
import Cart from './pages/cart/Cart'
import PlaceOrder from './pages/placeOrder/PlaceOrder'
import Footer from './components/footer/Footer'
import LoginPopUp from './components/loginPopUp/LoginPopUp'
import Verify from './pages/verify/Verify'
import Myorders from './pages/myorders/Myorders.jsx'
import { StoreContext } from './context/StoreContext.jsx'
const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const { url } = useContext(StoreContext);
  return (
    <>
      {showLogin ? <LoginPopUp setShowLogin={setShowLogin} /> : <></>}
      <div className='app'>
        <Navbar setShowLogin={setShowLogin} />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/order' element={<PlaceOrder />} />
          <Route path='/verify' element={<Verify />} />
          <Route path='/myorders' element={<Myorders />} />
        </Routes>
        <Footer />
      </div>
    </>
  )
}

export default App
