const express = require('express')

const router = express.Router()

// const bodyParser = require('body-parser')
const path = require('path')
// const rootDir=require('../utill/path')

const productsController = require('../controllers/products')


//middlewares


router.get('/add',productsController.getAddProduct)

router.post('/products',productsController.PostAddProduct)

router.get('/edit-product/:productid',productsController.EditProduct)
router.post('/edit-product',productsController.postEditProduct)
router.post('/delete-product/:productid',productsController.deleteProduct)




router.get('/aproducts',productsController.getAdminProducts)
 
// module.exports={router: router, users: users}; 

module.exports=router;