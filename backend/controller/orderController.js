const express=require('express')

const {Order}=require('../schemas/orderSchema')




exports.createOrder=async(req,res)=>{
    try{
      const { cartItems } = req.body || {};
      if (!Array.isArray(cartItems) || cartItems.length === 0) {
        return res.status(400).json({ error: 'cartItems is required' });
      }
      const amount = cartItems.reduce((acc, item) => acc + (item.price || 0) * (item.qty || 1), 0);
      const newOrder = new Order({

        cartItems,
        amount: String(amount),
        status: 'PLACED',
        createdAt: new Date()
      });
      const saved = await newOrder.save();
      res.json(saved);
    } catch(error){
      console.error('Order error', error);
      res.status(500).json({ error: 'Failed to place order' });
    }
}

exports.getOrder=async(req,res) => {
 
    try{
        const orderProduct=await Order.find();
        res.json(orderProduct)
    }
   catch(error){
      return  res.status(404).json({message:error.message
   })}
}

exports.deleteOrder=async(req,res)=>{
    const orderDelete=await Order.findByIdAndDelete({_id:req.params.id})

console.log("Deleted");
res.send("Product Deleted Successfully")
}