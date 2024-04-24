const path = require('path')
const fs = require('fs')

const rootDir = path.dirname(require.main.filename)
const p = path.join(rootDir,  'data', 'cart.json')

module.exports = class Cart {
  static addProduct(id,productPrice,title) {
    fs.readFile(p, (err, fileContent) => {
      let cart = {
        products: [],
        totalPrice: 0
      }
    //  console.log("length",fileContent.length)
      if (!err && fileContent.length>0) {
        try {
            
            cart = JSON.parse(fileContent);
          //  console.log("cart",cart)
          } catch (e) {
            console.error('Failed to parse cart JSON:', e);
            return;
          }
      }
    
      const existingProductIndex = cart.products.findIndex(
        product => product.id === id
      )

      //console.log("existingProductIndex",existingProductIndex)
      let updateProduct


      if (existingProductIndex>=0) {
        
        updateProduct = { ...cart.products[existingProductIndex] }
        //console.log("up",updateProduct,updateProduct.qty)
        updateProduct.qty += 1
        cart.products[existingProductIndex] = updateProduct; 
      } else {
        updateProduct = { id: id, qty: 1 ,title : title}
        //console.log("updateProduct",updateProduct)
        cart.products.push(updateProduct)
      }
      cart.totalPrice=cart.totalPrice+Number(productPrice)
      fs.writeFile(p,JSON.stringify(cart),err=>{
        console.log(err)
      })

      console.log(updateProduct)
    })
  }

  
  static getAllCart(callback) {
    fs.readFile(p, (err, fileContent) => {
      if (err) {
        console.error('Failed to read file:', err);
        callback(null);  
      } else {
        try {
          const cart = JSON.parse(fileContent);  
          callback(cart);  
        } catch (e) {
          console.error('Failed to parse cart JSON:', e);
          callback(null);
        }
      }
    });
  }
}


