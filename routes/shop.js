const path = require('path')
const express = require('express')
const router = express.Router()
const adminData = require('./admin.js')
const productsController = require('../controllers/products')
const shopController = require('../controllers/shop')

router.get('/',productsController.getProducts)
router.get('/products',shopController.getProducts)
router.get('/products/:productId',shopController.getProduct)
router.get('/cart',shopController.getCart)
router.post('/cart',shopController.postCart)
router.get('/orders',shopController.getOrders)
router.get('/checkout',shopController.getCheckout)

module.exports=router     