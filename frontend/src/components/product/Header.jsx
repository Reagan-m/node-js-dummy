import React from 'react'
import { HeroImg } from '../../assets/Img'
import { useNavigate } from 'react-router-dom'

function Header() {
    const navigate=useNavigate()
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-20 px-4">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Clothes That Get{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              YOU Noticed
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-gray-600 leading-relaxed">
            Fashion is part of the daily air and it does not quite help that it changes all the time. 
            Clothes have always been a marker of the era and we are in a revolution. Your fashion makes 
            you been seen and heard that way you are. So, celebrate the seasons new and exciting fashion 
            in your own way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              onClick={() => navigate("/register")}
            >
              Get Started
            </button>
            <button 
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 transform hover:scale-105"
              onClick={() => navigate("/product")}
            >
              Shop Now
            </button>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur opacity-20 animate-pulse"></div>
            <img 
              src={HeroImg} 
              alt="Fashion Collection" 
              className="relative w-full h-auto max-w-lg rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header
