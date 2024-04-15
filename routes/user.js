const path = require('path')
const express = require('express')
const router = express.Router()
const adminData = require('./admin.js')



router.get('/',(req,res,next)=>{
    // res.sendFile(path.join(__dirname,'../','views','user.html'))
    //console.log("here at users",routes.users)
    data=adminData.users
    console.log('data',data)
    res.render('user',{data: data})  
  

})

module.exports=router     