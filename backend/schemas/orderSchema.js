import mongoose  from 'mongoose';
// import {User} from './userSchema';

const OrderSchema=new mongoose.Schema({
    cartItems:Array,
    amount:String,
    status:String,
    createdAt:Date, 
   

})

export const Order=mongoose.model("Order",OrderSchema)