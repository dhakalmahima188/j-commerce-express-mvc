const express = require('express')
const bodyParser = require('body-parser')

const app = express()
const adminRoutes=require('./routes/admin.js')

app.use(bodyParser.urlencoded({ extended:true}))

app.use('/admin',adminRoutes)


 
app.get('/',(req,res,next)=>{
    console.log("here at app2")
    res.send('Hello HOme Page dhakal')
    })

app.use((req,res,next)=>{

    res.status(404).send("Page Not Found")
    //res.send('this always runs dhakal')
    //next()
})



app.listen(3000)
