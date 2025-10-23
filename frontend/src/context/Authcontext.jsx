import axios from "axios";
import { useState,useEffect } from "react";
import { createContext } from "react";
import { toast } from "react-toastify";

 export const AuthContext=createContext();
 export const AuthProvider=({children})=>{
    const [user,setUser]=useState(null)
    const [product,setProduct]=useState([])
    const [cart,setCart]=useState([])
    const[qty,setQty]=useState(1);
    const [orders,setOrders]=useState([])
 

    const[token,setToken]=useState(localStorage.getItem('token'))
    console.log("Token being used:", token);
    useEffect(()=>{
        if(token){
            localStorage.setItem("token",token)
        }else{
            localStorage.removeItem("token",token)
        }
    },[token])




const increase = (id) => {
  setCart((prevCart) =>
    prevCart.map((item) =>
      item._id === id ? { ...item, qty: (item.qty || 1) + 1 } : item
    )
  );
};

const decrease = (id) => {
  setCart((prevCart) =>
    prevCart.map((item) =>
      item._id === id ? { ...item, qty: Math.max(1, (item.qty || 1) - 1) } : item
    )
  );
};


const updateQty = (id, quantity) => {
  const quentity = parseInt(quantity, 10);
  if (Number.isNaN(quentity)) return;
  const clamped = Math.max(1, quentity);
  setCart((prevCart) =>
    prevCart.map((item) =>
      item._id === id ? { ...item, qty: clamped } : item
    )
  );
};

const addToCart = async (id) => {
  try {
    const response = await axios.get(`http://localhost:6050/get/${id}`);
    const fetched = Array.isArray(response.data) ? response.data[0] : response.data;
    if (!fetched) return null;

    const cartExist = cart.find((item) => item._id === id);
    if (!cartExist) {
      const itemQty = { ...fetched, qty: 1 };
      setCart((prevCart) => [...prevCart, itemQty]);
      toast.success("Cart item successfully Added")
    }
    return fetched;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
};
const BuyNow = async (id) => {
  try {
    const response = await axios.get(`http://localhost:6050/get/${id}`);
    const fetched = Array.isArray(response.data) ? response.data[0] : response.data;
    if (!fetched) return null;

    const itemQty = { ...fetched, qty: 1 };
    const orderRes = await axios.post("http://localhost:6050/order", { cartItems: [itemQty] });
    toast.success('Order placed Successfully');
    return orderRes.data;
  } catch (error) {
    console.error("Error placing Buy Now order:", error);
    toast.error('failed to place order')
    return null;
  }
};


const removeCart=(id)=>{
    setCart((prev)=>prev.filter(p=>(p._id !== id && p.id !== id)))
}
const register=async(name,email,password)=>{
        try{
            const res=await axios.post("http://localhost:6050/register",{name,email,password})
          setUser(res.data.user)
        }
        catch (err){
            throw err;
        }
    }
const logout=()=>{
    setUser(null)
    setToken(null)
    localStorage.removeItem("token")
    toast.info("logged out")
};

const login=async(email,password)=>{
  const response=await axios.post("http://localhost:6050/login",{email,password})
  const issuedToken = response?.data?.token;
  if (issuedToken) {
    setToken(issuedToken);
    localStorage.setItem('token', issuedToken);
  }
  await profile();
}


const profile = async () => {
  const token = localStorage.getItem("token");

  try {
    const response = await axios.get("http://localhost:6050/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setUser(response.data.user);
    console.log(response.data.message);
  } catch (err) {
    console.error("Profile fetch failed:", err.message);
  }
};
useEffect(() => {
  const token = localStorage.getItem("token");
  if (token) {
    profile(); 
  }
}, []);
const create = async (product) => {
  try {
    const response = await axios.post("http://localhost:6050/create", product);
    return response.data;
 
  } catch (error) {
    console.error("Failed to create product:", error);
    throw error;
  }
};


const editProduct = async (id, updatedProduct) => {
  try {
   console.log("Updating product:", id, updatedProduct);
    const response = await axios.put(`http://localhost:6050/update/${id}`, updatedProduct);
     toast.success("Product updated successfully!");
  } catch (error) {
    console.error("Failed to update product:", error);
    toast.error("Failed to update product");
   
  }
};
const getProduct = async () => {
  const response = await axios.get("http://localhost:6050/get");
  setProduct(response.data);  
  return response.data;       
}
const deleteProduct=async(id)=>{
  const response=await axios.delete(`http://localhost:6050/delete/${id}`)
 
  getProduct();
  //  setProduct(response.data)
   toast.success("Product deleted successfully!");
}

const cancelOrder=async(orderId)=>{
  try{
    await axios.delete(`http://localhost:6050/deleteorder/${orderId}`)
    setOrders((prev)=>prev.filter(o=>o._id!==orderId && o.id!==orderId))
    toast.info("Order cancelled ")
  }catch(err){
    toast.error("Failed to cancel order")
  }
}





const placeOrder=async()=>{
  if(!cart.length){
    toast.info('cart is empty');
    return null;
  }
  try{
    const datas={cartItems:cart};
    const response=await axios.post("http://localhost:6050/order",datas);
    toast.success('Order placed Successfully');
    return response.data;

  }catch(err){
    console.log(err)
    toast.error('failed to place order')
    return null
  }

}
const orderProducts=async()=>{
  const response=await axios.get("http://localhost:6050/getorder");
  setOrders(response.data)
  return response.data


}
    return(
        <>
        <AuthContext.Provider value={
          {
            user,register,login,logout,create,product,getProduct,profile,cancelOrder,addToCart,
          removeCart,cart,increase,decrease,updateQty,placeOrder,setQty,qty,orderProducts,
          orders,BuyNow,editProduct,deleteProduct
        } }>
            {children}
        </AuthContext.Provider>
        
        </>
    )
 }


