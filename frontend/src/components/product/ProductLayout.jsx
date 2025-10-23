import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/Authcontext';
import { useNavigate } from 'react-router-dom';
import { AiOutlineStar } from 'react-icons/ai';
import { FaSearch, FaEdit } from 'react-icons/fa';
import { MdDeleteSweep } from 'react-icons/md';

function ProductLayout() {
  const { getProduct, addToCart, BuyNow,deleteProduct } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState({ title: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setInput(e.target.value);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch({
      title: input,
    });
   
   
  };

useEffect(() => {
  async function fetchProducts() {
    const data = await getProduct();

    if (search.title) {
      const filteredProducts = data.filter((product) =>
        (product?.title ?? '').toLowerCase().includes(search.title.toLowerCase())
      );
      setProducts(filteredProducts);
    } else {
      setProducts(data);
    }
  }
  fetchProducts();
}, [search.title]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
     
      <div className="max-w-4xl mx-auto mb-12 px-4">
        <form
          className="flex items-center gap-3 bg-white border border-gray-200 rounded-full px-6 py-4 shadow-lg hover:shadow-xl transition-all duration-300"
          onSubmit={handleSearch}
        >
          <input
            type="text"
            placeholder="Search for your favorite products..."
            className="flex-grow outline-none px-3 py-2 text-gray-700 placeholder:text-gray-400 text-lg"
            name="title"
            value={input}
            onChange={handleChange}
          />
          <button className="text-blue-600 hover:text-blue-800 text-xl p-2 rounded-full hover:bg-blue-50 transition-colors">
            <FaSearch />
          </button>
        </form>
      </div>

      
      <div className="max-w-7xl mx-auto px-4">
        {products.length === 0 ? (
          <div className="text-center py-20">
         <p className="text-xl text-gray-600">Loading products...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((p) => (
              <div
                key={p._id || p.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={p.image_url}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    alt={`Image of ${p.title}`}
                  />
                  <div className="absolute top-4 right-4 bg-white bg-opacity-90 rounded-full px-3 py-1 text-sm font-semibold text-gray-800">
                    ₹{p.price}
                  </div>
                </div>
                
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{p.title}</h3>
                    <p className="text-lg text-gray-600 font-medium">{p.brand}</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      <AiOutlineStar className="text-yellow-400 text-xl" />
                      <span className="ml-1 text-gray-700 font-semibold">{p.rating}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <button
                      className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
                      onClick={() => {
                        addToCart(p._id);
                        navigate('/cart');
                      }}
                    >
                      Add to Cart
                    </button>
                    <button
                      className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
                      onClick={async () => {
                        const res = await BuyNow(p._id);
                        if (res) {
                          navigate('/orders');
                        }
                      }}
                    >
                      Buy Now
                    </button>
                  </div>
                
                  <div className="flex justify-center">
                    <button
                      className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300"
                      onClick={() => navigate(`/editproduct/${p._id}`)}
                    >
                      <FaEdit className="text-sm" />
                      Edit Product
                    </button>
                    <button onClick={()=>{deleteProduct(p._id), navigate('/add')}}
                    className='gap-2 bg-red-600 p-4 rounded-lg transition-colors duration-300 '>< MdDeleteSweep/></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductLayout;
