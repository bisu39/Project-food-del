import React from 'react'
import './footer.css'
import { assets } from '../../assets/frontend_assets/assets.js';

const Footer = () => {
    return (
        <div className='footer' id='footer'>
            <div className="footerContent">
                <div className="footerContetLeft">
                    <img src={assets.logo} alt='brand-logo' />
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatem reiciendis molestias eius nobis fugit quisquam consequuntur, iure quod voluptates iusto.</p>
                    <div className="footerSocialIcons">
                        <img src={assets.facebook_icon} alt="" />
                        <img src={assets.twitter_icon} alt="" />
                        <img src={assets.linkedin_icon} alt="" />
                    </div>
                </div>
                <div className="footerContetCenter">
                    <h2>COMPANY</h2>
                    <ul>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Delivery</li>
                        <li>Privacy policy</li>
                    </ul>
                </div>
                <div className="footerContetRight">
                    <h2>GET IN TOUCH</h2>
                    <ul>
                        <li>+91-4567904568</li>
                        <li>contact@tomato</li>
                    </ul>
                </div>
            </div>
            <hr />
            <p className="footerCopyright">Copyright 2026 @ tomato.com - All Right Reserved.</p>
        </div>
    )
}

export default Footer
