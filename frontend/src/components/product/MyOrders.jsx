import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/Authcontext';
import { AiOutlineStar } from 'react-icons/ai';
import { useNavigate } from 'react-router-dom';

function MyOrders() {
  const { orders, orderProducts, cancelOrder,qty } = useContext(AuthContext);
  const [ordered, setOrdered] = useState([]);
const navigate=useNavigate()
  useEffect(() => {
    async function fetchOrders() {
      const data = await orderProducts();
      setOrdered(data);
      console.log(data);
    }
    fetchOrders();
  }, []);

  return (
    <>
          <h1 className="text-3xl font-bold text-center mb-6">Your Orders</h1>
      {orders.length === 0 ? (
        <div className="text-center">
          <p className="text-xl text-gray-600">Your cart is empty</p>
           <button onClick={()=>navigate('/product')} className='bg-blue-500 px-6 py-3'>Add Product</button>
   
        </div>
      ) : (
        <div className="grid gap-4 grid-cols-3 ">
          {orders.map((order) => (
            <div key={order._id} className="mb-10 w-full border-1-gray">
              <h2 className="text-xl font-bold mb-2">Order ID: {order._id}</h2>

              <div className="flex flex-wrap gap-4">
                {order.cartItems.map((item) => (
                  <div
                    key={item._id}
                    className="w-[400px]  p-5 hover:shadow-2xl mb-3 rounded-2xl hover:shadow-gray-600 bg-white"
                  >
                    <img
                      src={item.image_url}
                      className="w-full h-40  object-contain mb-2"
                      alt={item.title}
                    />

                    <p className="text-2xl font-semibold">{item.title}</p>
                   

                    <p className="flex items-center text-lg">
                      <AiOutlineStar className="mr-1 text-yellow-500" />
                      {item.rating}
                    </p>

                    <p className="text-lg">₹{item.price}</p>

                    <button
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 mt-2 rounded"
                      onClick={() => cancelOrder(order._id)}
                    >
                      Cancel
                    </button>
                  </div>
                ))}
              </div>
              <div className='flex justify-around text-3xl' >
                
                 <p className="text-lg text-green-600"><span>status:</span>{order.status}</p>
                 <p className="text-lg text-red-600"><span>Total Amount:</span>{order.amount}</p>

              </div>

            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default MyOrders;
