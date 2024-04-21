
const Product=require('../models/product')


exports.getAddProduct=(req,res)=>{  
    //res.sendFile(path.join(rootDir,'views','adduser.html'))
    res.render('admin/addproduct',{
        title : 'Addproduct'
    })

    //res.send('<form method="POST" action="/admin/users"><input type="text" name="username"></input><button type="submit">submit</button></form>')    //res.redirect('/')
    // console.log("here at add")
  
}

exports.PostAddProduct=(req,res)=>{
    const title =req.body.title
    const imageUrl=req.body.url
    const price =req.body.price
    const description = req.body.description
    const product = new Product(title,imageUrl,price,description)
    product.save()
    // console.log('from post app',product) 
    
//     console.log("user added",req.body.username)
//     users.push( req.body.username)
//     console.log("here,users",users)
//    // res.send(' user added: '+req.body.username)
    res.redirect('/')
}


exports.getProducts=(req,res,next)=>{
    // res.sendFile(path.join(__dirname,'../','views','user.html'))
    //console.log("here at users",routes.users)
    // const products=Product.fetchAll()
    
    // console.log('data',products)
    // res.render('user',{data: products})  
    Product.fetchAll((products)=>{
        res.render('shop/index',{
            data: products,
            title:'Ecommerce',
        })  //now we get proyduct
    })
  

}


exports.getAdminProducts=(req,res,next)=>{
    // res.sendFile(path.join(__dirname,'../','views','user.html'))
    //console.log("here at users",routes.users)
    // const products=Product.fetchAll()
    
    // console.log('data',products)
    // res.render('user',{data: products})  
    Product.fetchAll((products)=>{
        res.render('admin/products',{
            data: products,
            title:'admin',
        })  //now we get proyduct
    })
  

}