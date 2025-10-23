import React, { useEffect, useState } from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../context/Authcontext'
import { FaPlus } from 'react-icons/fa';
import { FaMinus } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom'

function Cart() {
    const { cart, removeCart,decrease,increase,updateQty,placeOrder } = useContext(AuthContext)
    const navigate = useNavigate();
    console.log(cart) 
  
    const handlePlaceOrder = async () => {
      const res = await placeOrder();
      if (res) navigate('/orders');
    }
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Your Cart</h1>
      
      {cart.length === 0 ? (
        <div className="text-center">
          <p className="text-xl text-gray-600">Your cart is empty</p>
          <button onClick={()=>navigate('/product')} className='bg-blue-500 px-6 py-3'>Add Product</button>
        </div>
      ) : (
        <div className="grid gap-4">
         {cart.map((item, index) => {
  return (
    <div key={item._id || index} className="border rounded-lg p-4 shadow-md bg-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <img 
            src={item.image_url } 
            alt={item.title } 
            className="w-20 h-20 object-cover rounded"
          />
          <div>
            <h3 className="text-lg font-semibold">{item.title || 'No Title'}</h3>
            <p className="text-xl font-bold text-green-600">
              ₹{item.price !== undefined ? item.price : '0.00'}
            </p>
          </div>
          <div  className="text-lg text-center  p-1.5 font-semibold"><p>{item.brand}</p></div>
        </div>
            <div className='flex items-center space-x-2'>
              <button onClick={() => decrease(item._id)} className='border p-2 bg-red-200'>
                <FaMinus />
              </button>
        
              <input
                type='number'
                min={1}
                step={1}
                value={item.qty || 1}
                onChange={(e) => updateQty(item._id, e.target.value)}
                className='w-16 text-center outline-0 border-2 text-2xl'
              />
        
              <button onClick={() => increase(item._id)} className='border p-2 bg-red-200'>
                <FaPlus />
              </button>
            </div>
        <button 
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
          onClick={() => removeCart(item._id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
})}

          
          <div className="mt-6 text-center">
            <p className="text-xl font-semibold">
              Total Items: {cart.length}
            </p>
            <p className="text-2xl font-bold text-green-600">
              Total Price: ₹{cart.reduce((total, item) => total + (item.price || 0) * (item.qty || 1), 0)}
            </p>
           
          </div>
          <div className='text-end'>
             <button onClick={handlePlaceOrder} className='bg-yellow-300 w-50 p-5 rounded-b-lg  '>Place Order</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
