const express=require('express');
const router=express.Router();
const {getProduct,getOneProduct,createProduct,productUpdate,deleteProducts}=require('../controller/productController')
router.get('/get',getProduct);
router.get('/get/:id',getOneProduct)
router.post('/create',createProduct)
router.put('/update/:id',productUpdate)
router.delete('/delete/:id',deleteProducts)


module.exports=router;