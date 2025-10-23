// const mongoose = require('mongoose');
import mongoose  from 'mongoose';

const ProductSchema=new mongoose.Schema({
    title:String,
    brand:String,
    price:Number,
    image_url:String,
    rating:String,
})


export const Product =mongoose.model("product",ProductSchema);
