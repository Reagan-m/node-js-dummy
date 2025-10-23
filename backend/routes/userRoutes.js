const express=require('express');
const router=express.Router();
const{getUser,registerUser,loginUser,userProfile}=require('../controller/userController')
router.get('/all',getUser)
router.post('/register',registerUser)
router.post('/login',loginUser)
router.get('/profile',userProfile)


module.exports=router;