import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import About from '../pages/About'
import MegaMenu from '../pages/MegaMenu'
import CartSystem from '../redux/CartSystem'
import Contact_us from '../pages/Contact_us'
import Cart from '../components/Cart'
import {Provider} from 'react-redux';
import Store from '../redux/Store'
import LoginModal from '../features/LoginModal'
import Dashboard from '../pages/Dashboard'
import AboutUs from '../components/AboutUs'
import ContactUs from '../components/ContactUs'

const Router = () => {
    const router = createBrowserRouter([
        {
            path:'/',
            element:<MainLayout/>,
            children:[
                {
                    index:true,
                    element:<Home/>
                },
                {
                    path:'/aboutus',
                    element:<AboutUs/>
                },
                {
                   path:'/mega_menu',
                    element:<MegaMenu/>
                },
                {
                   path:'/Cart',
                    element:<Cart/>
                },
               
                {
                   path:'/contactus',
                    element:<ContactUs/>
                },
                {
                    path:'/login',
                    element:<LoginModal/>
                },
                {
                    path:'/dashboard',
                    element:<Dashboard/>
                },
            ]
        }
    ])
  return (

        <Provider store = {Store}> 
        <RouterProvider router={router}/>
        </Provider>
  )
}

export default Router