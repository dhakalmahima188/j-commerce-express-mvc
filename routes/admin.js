const express = require('express')

const router = express.Router()
const bodyParser = require('body-parser')

//middlewares

router.get('/add',(req,res)=>{    
    res.send('<form method="POST" action="/admin/users"><input type="text" name="username"></input><button type="submit">submit</button></form>')    //res.redirect('/')
    console.log("here at add")
  
})
router.post('/users',(req,res)=>{
    console.log("user added",req.body.username)
    res.send(' user added: '+req.body.username)
    //res.redirect('/')
})

module.exports=router;