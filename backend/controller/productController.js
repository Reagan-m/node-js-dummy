const express=require('express')

const {Product}=require('../schemas/productSchema')
const mongoose=require('mongoose')


exports.getProduct=async(req,res) => {
 
    try{
        const product=await Product.find();
        res.json(product)
    }
   catch(error){
      return  res.status(404).json({message:error.message
   })}
}
exports.getOneProduct=async(req,res)=>{
    try{
 const product=await Product.find({_id:req.params.id});
        res.json(product)
    }
    catch(error){
      return  res.status(404).json({message:error.message
   })}
}
exports.createProduct=async(req,res)=>{
    const newproduct=new Product({
        title:req.body.title,
        brand:req.body.brand,
        price:req.body.price,
        image_url:req.body.image_url,
        rating:req.body.rating
    })
    console.log('Product:', Product);
    try{
        const Products=await newproduct.save()
         res.status(200).json(Products)

    }
    catch(error){
      return  res.status(404).json({message:error.message
        })
    }

}

exports.productUpdate=async(req,res)=>{
    try{
        const product=await Product.findByIdAndUpdate({_id:req.params.id},
            {
                title:req.body.title,
        brand:req.body.brand,
        price:req.body.price,
        image_url:req.body.image_url,
        rating:req.body.rating, 
            },{
                new:true
            }
        );
        res.status(202).json(product)

    }
    catch(error){
      return  res.status(404).json({message:error.message
        })
    }

}

exports.deleteProducts=async(req,res)=>{
    const productDelete=await Product.findByIdAndDelete({_id:req.params.id})

console.log("Deleted");
res.send("Product Deleted Successfully")
}