import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-6xl mx-auto px-4 text-center">
      
        <div className="flex flex-wrap justify-center gap-6 mb-6">
          <Link to="/" className="text-gray-300 hover:text-white transition-colors">
            Home
          </Link>
          <Link to="/product" className="text-gray-300 hover:text-white transition-colors">
            Products
          </Link>
          <Link to="/cart" className="text-gray-300 hover:text-white transition-colors">
            Cart
          </Link>
          <Link to="/orders" className="text-gray-300 hover:text-white transition-colors">
            Orders
          </Link>
        </div>
        
     
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Raj Store</h3>
          <p className="text-gray-400 text-sm">
            Your one-stop destination for Raj fashion
          </p>
        </div>
        
      
        <div className="border-t border-gray-700 pt-6">
          <p className="text-gray-400 text-sm">
            © {currentYear} Raj Store. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
