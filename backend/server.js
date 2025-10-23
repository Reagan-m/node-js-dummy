const express= require('express')
const bodyParser=require('body-parser')
const dotenv = require('dotenv');

const cors = require('cors');
const dbconnect=require('./database/database')

const productRoutes=require('./routes/productRoutes')
const userRoutes=require('./routes/userRoutes')
const orderRoutes=require('./routes/orderRoutes')

dotenv.config();

console.log(process.env.NAME);
dbconnect;
const app=express();
app.use(cors(
    {
        origin : ["http://localhost:5173/",],
        methods : ["GET", "POST", "PUT","DELETE",],
    }
));
app.use(bodyParser.json());
app.use(productRoutes)
app.use(userRoutes)
app.use(orderRoutes)



app.listen(6050,()=>{
    console.log('server is listining at 6050')
})