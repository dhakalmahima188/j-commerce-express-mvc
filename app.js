const express = require('express')
const bodyParser = require('body-parser')

const app = express()
const adminRoutes=require('./routes/admin.js')
const shopRoutes=require('./routes/shop.js')

app.use(bodyParser.urlencoded({ extended:true}))

app.use('/admin',adminRoutes)
app.use('/',shopRoutes)


 


app.use((req,res,next)=>{

    res.status(404).send("Page Not Found")
    //res.send('this always runs dhakal')
    //next()
})



app.listen(3011)
