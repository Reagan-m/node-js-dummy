const express=require('express')
const mongoose=require('mongoose')
const {User}=require('../schemas/userSchema')
const bcrypt=require('bcrypt')
const jwt = require('jsonwebtoken');

const secretKey="qwer1234";





exports.getUser=async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch users" });
    }
}


exports.registerUser=async(req,res)=>{
   try{
     const{name,email,password}=req.body;
      const existingUser = await User.findOne({ email });
    if(existingUser){
        return res.status(404).json({error:"Email already Exists"})
    }
    const hashPassword=await bcrypt.hash(password,10)
    const user=new User({name,email,password:hashPassword})
    await user.save();
    res.json({ message: "User registered successfully" });
   }
   catch (error) {
        res.status(500).json({ error: "Server error" });
    }

}

exports.loginUser=async(req,res)=>{
    const {email,password}=req.body

    const user=await User.findOne({email});
    
    if(!user){
        return res.status(400).json({error:"User not Found"})
    }
    const matching= await bcrypt.compare(password,user.password)
    if(!matching){
        return res.status(400).json({erroe:"invalid Data"})
    }
    const token=jwt.sign({name:user.name},secretKey)
    res.json({token})
   
}
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(400).json({ error: "Access denied" });
  }

  const token = authHeader.split(' ')[1]; 

  try {
    const verified = jwt.verify(token, secretKey);
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ error: "Invalid token" });
  }
};

exports.userProfile=[verifyToken, async (req, res) => {

  try {
    const user = await User.findOne({ name: req.user.name }).select("name email");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: `Welcome ${user.name}`,
      user
    });
  }
   catch (err) {
    console.error("Profile fetch error:", err);
    res.status(500).json({ message: "Server error" });
  }
}]



