import React, { useContext } from 'react'
import {Outlet,Link} from "react-router-dom"
import { FaCartArrowDown } from 'react-icons/fa';
import { TbShoppingBagCheck } from 'react-icons/tb';
import { AuthContext } from './context/Authcontext';
import { ToastContainer,Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaUserSecret } from 'react-icons/fa';
import { IoBagAddSharp } from 'react-icons/io5';
import { Logo } from './assets/Img'
import Footer from './components/Footer'

function App() {
     const { cart,user } = useContext(AuthContext)
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
     <ToastContainer
position="top-left"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Bounce}
/>     
     
     <header className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg sticky top-0 z-50">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="flex justify-between items-center py-4">
           
          
           <Link to="/" className="flex items-center space-x-3 group">
             <div className="relative">
               <img src={Logo} alt="App Logo" className="w-12 h-12 object-contain transition-transform duration-300 group-hover:scale-110" />
             </div>
             <span className="text-white text-xl font-bold hidden sm:block">Raj Store</span>
           </Link>

  
           <nav className="hidden md:flex items-center space-x-8">
             <Link to="/login" className="text-white hover:text-blue-100 text-lg font-medium transition-colors duration-300 hover:scale-105">
               Login
             </Link>
             <Link to="/product" className="text-white hover:text-blue-100 text-lg font-medium transition-colors duration-300 hover:scale-105">
               Products
             </Link>
             <Link to="/cart" className="flex items-center space-x-2 text-white hover:text-blue-100 text-lg font-medium transition-colors duration-300 hover:scale-105 group">
               <div className="relative">
                 <FaCartArrowDown className="text-xl group-hover:scale-110 transition-transform duration-300" />
                 {cart.length > 0 && (
                   <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                     {cart.length}
                   </span>
                 )}
               </div>
               <span className="hidden lg:block">Cart</span>
             </Link>
             <Link to="/orders" className="flex items-center space-x-2 text-white hover:text-blue-100 text-lg font-medium transition-colors duration-300 hover:scale-105 group">
               <TbShoppingBagCheck className="text-xl group-hover:scale-110 transition-transform duration-300" />
               <span className="hidden lg:block">Orders</span>
             </Link>
           </nav>

        
           <div className="flex items-center space-x-4">
             <Link to="/Add" className="flex items-center space-x-2 text-white hover:text-blue-100 text-lg font-medium transition-colors duration-300 hover:scale-105 group">
               <IoBagAddSharp className="text-xl group-hover:scale-110 transition-transform duration-300" />
               <span className="hidden sm:block">Add Product</span>
             </Link>
             
           
             <Link to="/user" className="flex items-center space-x-2 text-white hover:text-blue-100 text-lg font-medium transition-colors duration-300">
  <div className="relative">
    <FaUserSecret className="text-xl transition-transform duration-300" />
  </div>
  <span className="hidden sm:block">{user?.name || 'Guest'}</span>
</Link>

         

           </div>
         </div>
       </div>
     </header>
      <main className="flex-1">
       <Outlet/>
     </main>

     
     <Footer />
    </div>
  )
}

export default App
