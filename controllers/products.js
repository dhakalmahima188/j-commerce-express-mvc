
const Product=require('../models/product')


exports.getAddProduct=(req,res)=>{  
    //res.sendFile(path.join(rootDir,'views','adduser.html'))
    res.render('adduser',{
        title : 'addme'
    })

    //res.send('<form method="POST" action="/admin/users"><input type="text" name="username"></input><button type="submit">submit</button></form>')    //res.redirect('/')
    console.log("here at add")
  
}

exports.PostAddProduct=(req,res)=>{
    const product = new Product(req.body.username)
    product.save()
    console.log('from post app',product) 
    
//     console.log("user added",req.body.username)
//     users.push( req.body.username)
//     console.log("here,users",users)
//    // res.send(' user added: '+req.body.username)
    res.redirect('/')
}


exports.getProducts=(req,res,next)=>{
    // res.sendFile(path.join(__dirname,'../','views','user.html'))
    //console.log("here at users",routes.users)
    const products=Product.fetchAll()
    
    console.log('data',products)
    res.render('user',{data: products})  
  

}