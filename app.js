const express = require('express')
const bodyParser = require('body-parser')
const path = require('path')
const exphbs=require('express-handlebars')

const app = express()

// app.set('view engine','pug') 
// app.engine('hbs', exphbs({  extname: '.hbs' }));

app.set('view engine','ejs') 
app.set('views','views') 


const adminRoutes=require('./routes/admin.js')
const userRoutes=require('./routes/user.js')
console.log(adminRoutes.users)


app.use(bodyParser.urlencoded({ extended:true}))

app.use('/admin',adminRoutes.router)
app.use('/',userRoutes)
app.use(express.static(path.join(__dirname,'public')))
 

 


app.use((req,res,next)=>{

    res.status(404).send("Page Not Found")
    //res.send('this always runs dhakal')
    //next()
})



app.listen(8081)
