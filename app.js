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
const shopRoutes=require('./routes/shop.js')

// console.log(adminRoutes.users)
app.use(bodyParser.urlencoded({ extended:true}))

app.use('/admin',adminRoutes)
app.use('/',shopRoutes)
app.use(express.static(path.join(__dirname,'public')))



app.use((req,res,next)=>{

    res.render('404')
    //res.send('this always runs dhakal')
    //next()
})



app.listen(9002)
