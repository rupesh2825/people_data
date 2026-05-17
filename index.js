const express = require('express');
const app=express();
const cors = require('cors')
require('dotenv').config();
const port = process.env.Port || 5000;
const dbconnect=require('./config/db');
const router=require('./router/user.route')

app.use(cors())
app.use(express.json())
app.use('',router)

dbconnect();


app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})
