import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/Authcontext';
import { toast } from 'react-toastify';

function ProductAdd() {
  const { create } = useContext(AuthContext);

  const [input, setInput] = useState({
    title: "",
    brand: "",
    image_url: "",
    rating: "",
    price: ""
  });

  const handleChange = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    create(input);
    toast.success("Product successfully created");
    setInput({
      title: "",
      brand: "",
      image_url: "",
      rating: "",
      price: ""
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-400 to-emerald-600 py-10 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-8 rounded-lg shadow-2xl"
      >
        <h2 className="text-2xl font-semibold text-center text-emerald-700 mb-6">
          Add New Product
        </h2>
       <input
            type='text'
            name='title'
            placeholder='Enter the title'
            value={input.title}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
            <input
            type='text'
            name='brand'
            placeholder='Enter the brand'
            value={input.brand}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
            <input
            type='text'
            name='price'
            placeholder='Enter the price'
            value={input.price}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
            <input
            type='url'
            name='image_url'
            placeholder='enter the image_url'
            value={input.image_url}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
            <input
            type='text'
            name='rating'
            placeholder='Enter the rating'
            value={input.rating}
            onChange={handleChange}
            className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
      
        <button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-md transition-all duration-300"
        >
          Submit
        </button>
         
      </form>
     
    </div>
  );
}

export default ProductAdd;
