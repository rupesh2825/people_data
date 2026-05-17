const express = require('express')
const router = express.Router()
const {register,get,login}=require('../controller/user')
router.post('/regiester',register)
router.post('/login',login)
router.get('/',get)
module.exports=router