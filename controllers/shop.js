const Product=require('../models/product')

exports.getProducts=((req,res)=>{
    Product.fetchAll(product=>{
        res.render('shop/product-list',{
             data : products,
             title:'All Products',
             path:'/products'})
    })
})



exports.getcart=((req,res)=>{
        res.render('shop/cart', {
        title:'All cart',
        path:'/cart'})
    })


exports.getOrders=((req,res=>{
    res.render('/shoporders',
    title ='orders',
    path='/orders')
    }))
