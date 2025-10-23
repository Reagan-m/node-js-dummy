import { useContext } from "react";
import { AuthContext } from "../context/Authcontext";
import { useState } from "react";
import {useNavigate} from"react-router-dom"
import { toast } from "react-toastify";

function Register() {
const {register}=useContext(AuthContext);
const[name,setName]=useState("");
const [email,setEmail]=useState("");
const[password,setPassword]=useState("");
const navigate=useNavigate()

const handleSubmit=async(e)=>{
    e.preventDefault()
    try{
        const data=await register(name,email,password);
        console.log(register.name)
        console.log(data)
       toast.success("Successfully registered ");
        setName("");
    setEmail("");
    setPassword("");
       navigate("/login")
    }
   catch (e) {
     alert(e.response?.data?.error || "Login failed");
     console.log(e)
    }

}
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 to-purple-300 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-purple-600 mb-6">Create Account</h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            value={name} 
            name='name'
            placeholder='Enter your name' 
            onChange={(e)=>setName(e.target.value)} 
            className="w-full px-4 py-3 rounded-md border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
            required
          />
          <input
            type="email" 
            value={email}  
            onChange={(e)=>setEmail(e.target.value)}
            placeholder='Enter your email' 
            name='email'
            className="w-full px-4 py-3 rounded-md border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
            required
          />
          <input 
            type="password" 
            value={password}  
            name='password'
            placeholder='Enter your password' 
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-md border border-gray-300 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
            required
          />
          <button 
            type="submit" 
            className="w-full bg-purple-500 hover:bg-purple-700 text-white font-semibold py-3 rounded-md transition-all duration-300 transform hover:scale-105"
          >
            Create Account
          </button>
        </form>
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Already have an account?{" "}
            <button 
              onClick={() => navigate("/login")}
              className="text-purple-600 hover:text-purple-800 font-semibold underline"
            >
              Sign in here
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register
