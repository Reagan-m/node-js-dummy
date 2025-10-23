import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Register from './components/Register.jsx'
import ProductLayout from './components/product/ProductLayout.jsx'
import { AuthProvider } from './context/Authcontext.jsx'
import Cart from './components/product/Cart.jsx'
import MyOrders from './components/product/MyOrders.jsx'
import Login from './components/Login.jsx'
import Profile from './components/Profile.jsx'
import Header from './components/product/Header.jsx'
import ProductAdd from './components/product/ProductAdd.jsx'
import EditProduct from './components/product/EditProduct.jsx'



 const AppRouter=createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    children:[
      {
        path:"/",
        element:<Header/>
      },
      {
        path:"/register",
        element:<Register/>,
      },
      {
        path:"/login",
        element:<Login/>
      },
      {
        path:"/product",
        element:<ProductLayout/>
      },
      {
        path:"/cart",
        element:<Cart/>
      },
      {
        path:"/orders",
        element:<MyOrders/>
      },
      {
        path:"/user",
        element:<Profile/>
      },
      { 
        path:"/add",
        element:<ProductAdd/>
      },
      {
        path:"/editproduct/:id",
        element:<EditProduct/>
      }
    ]
  }
 ])
const root=createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
 <AuthProvider>
  <RouterProvider router={AppRouter}/>
   </AuthProvider>
</React.StrictMode>)
