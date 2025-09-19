import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <img src={assets.logo} alt="" />
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Earum voluptatum illum eligendi sit quo maiores tenetur, explicabo quas et dicta aperiam cum dolorum ea, temporibus deserunt eveniet neque, quod repellat!</p>
                <div className="footer-social">
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
            </div>
            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div className="footer-content-right">
                <h2>Get In Touch</h2>
                <ul>
                    <li>+91 1234567890</li>
                    <li>+fooddev@gmail.com</li>
                </ul>
            </div>
            
        </div>
        <hr />
        <p className='footer-cpy-right'>Copyright 2025 Tomato.com</p>
      
    </div>
  )
}

export default Footer
