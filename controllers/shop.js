const Product=require('../models/product')

exports.getProducts=((req,res)=>{
    Product.fetchAll(product=>{
        res.render('shop/product-list',{
             data : product,
             title:'All Products',
             path:'/products'})
    })
})

exports.getProduct=((req,res)=>{     

    productId=req.params.productId
    console.log("ID",productId)
    Product.findById(productId,product=>{
        console.log("PRODUCT",product)
        res.render('shop/product-detail',{
            product:product,
            title:product.title,
            path:'/products'
        })
    })
})


exports.getCart=((req,res)=>{
        res.render('shop/cart', {
        title:'All cart',
        path:'/cart'})
    })


exports.getOrders=((req,res)=>{
    res.render('shop/orders',{
    title :'orders',
    path:'/orders'})
    })

 exports.getCheckout=((req,res)=>{
        res.render('shop/checkout',
       { title :'checkout',
        path : '/checkout'})
        })
    