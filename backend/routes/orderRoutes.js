
const express=require('express');
const router=express.Router();
const{createOrder,getOrder,deleteOrder}=require('../controller/orderController')

router.post('/order',createOrder)
router.get('/getorder',getOrder)
router.delete('/deleteorder/:id',deleteOrder)



module.exports=router;