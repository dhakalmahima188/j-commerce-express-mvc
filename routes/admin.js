const express = require('express')

const router = express.Router()
const bodyParser = require('body-parser')
const path = require('path')
const rootDir=require('../utill/path')
const users=[]


//middlewares

router.get('/add',(req,res)=>{  
    res.sendFile(path.join(rootDir,'views','adduser.html'))

    //res.send('<form method="POST" action="/admin/users"><input type="text" name="username"></input><button type="submit">submit</button></form>')    //res.redirect('/')
    console.log("here at add")
  
})

router.post('/users',(req,res)=>{
    
    console.log("user added",req.body.username)
    users.push( req.body.username)
    console.log("here,users",users)
   // res.send(' user added: '+req.body.username)
    res.redirect('/')
})
 
module.exports={router: router, users: users}; 