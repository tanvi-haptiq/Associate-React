import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa6'
import { Link } from 'react-router'

const Footer = () => {
  return (
    // <div>Footer</div>
    <footer className='border-1  bg-gray-800 text-white py-12 px-4 md:px-0 flex'>
        <div className=' mx-auto   flex flex-col' >
        
            <div className='flex justify-around  gap-20 items-center p-2'>
              <div >
              <h3 className='text-xl font-bold mb-4'>Daily Basket</h3>
              <p className='mb-4 '>Get the freshest groceries delivered right to your door — handpicked,<br /> packed with care, and always farm-fresh!</p>
                 <div className='mt-3'>
                <h3 className='font-medium mb-4'>Follow Us</h3>
                <div className='flex space-x-4'>
                  <FaFacebook className='w-5 h-5 text-white'/>
                  <FaInstagram className='w-5 h-5 text-white'/>
                  <FaTwitter className='w-5 h-5 text-white'/>
                </div>
              </div>
 
              </div>
             
              
            
               <div >
                <h3 className='text-xl font-bold mb-4'>Quick Links</h3>
                <ul className='space-y-2'>
                  <li className='hover:text-green-400 transition-all cursor-pointer'><Link to={"AboutUs"}> About Us</Link> </li>
                  <li className='hover:text-green-400 transition-all cursor-pointer'><Link to={"ContactUs"}> Contact Us</Link></li>
                </ul>
              </div>

              <div> 
                <h3 className='text-xl font-bold '>Contact</h3>
                <p className='mb-2'>123 Fresh Avenue, City Market, Metro City</p>
                <p className='mb-2'>Phone: +91 7276262178</p>
                <p className='mb-2'>Email: support@dailybasket.com</p>
              </div>
 
              
            </div>
                <div className='mt-8 pt-8 border-t border-gray-700 flex items-center justify-center text-center '>
                <p>&copy; {new Date().getFullYear()} DailyBasket. All rights reserved </p>
              </div>
            
            </div>
       
     


    </footer>
  )
}

export default Footer