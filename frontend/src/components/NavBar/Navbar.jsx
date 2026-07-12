import React, { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/frontend_assets/assets'
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext.jsx';
const Navbar = ({ setShowLogin }) => {
  const [menu, setMemu] = useState("home");
  const { getTotalCartAmount, token, setToken } = useContext(StoreContext);
  const navigate = useNavigate();
  const logout =()=>{
    localStorage.removeItem("token");
    setToken("");
    navigate("/")
  }

  const getOrders = () => {
    navigate('/myorders');
  }
  
  return (
    <div className='navBar'>
      <Link to='/'><img src={assets.logo} alt="" className='logo' /></Link>
      <ul className="navbarMenu">
        <Link to='/' onClick={() => { setMemu("home") }} className={menu === "home" ? "active" : ""}>Home</Link>
        <a href='#exploreMenu' onClick={() => { setMemu("menu") }} className={menu === "menu" ? "active" : ""}>Menu</a>
        <a href='#appDownload' onClick={() => { setMemu("mobile-app") }} className={menu === "mobile-app" ? "active" : ""}>Mobile App</a>
        <a href='#footer' onClick={() => { setMemu("contact-us") }} className={menu === "contact-us" ? "active" : ""}>Contact Us</a>
      </ul>
      <div className="navbarRight">
        <img src={assets.search_icon} alt="search" className='search' />
        <div className="navbarCart">
          <Link to='/cart'>
            <img src={assets.basket_icon} alt="" />
            <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
          </Link>
        </div>
        {!token ? <button onClick={() => setShowLogin(true)}>Log in</button>: <div className='navbar-profile'> 
          <img src={assets.profile_icon} alt="" />
          <ul className="navbar-profile-dropdown">
            <li><img src={assets.bag_icon} alt="" /><p onClick={getOrders}>Orders</p></li>
            <hr />
            <li onClick={logout}><img src={assets.logout_icon} alt="" /><p>Logout</p></li>
          </ul>
          </div>}
      </div>
    </div>
  )
}

export default Navbar;
