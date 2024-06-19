const fs = require("fs");
const path = require("path");

rootDir = path.dirname(require.main.filename);
const p = path.join(rootDir, "data", "products.json");
console.log(p);

const products = [];

module.exports = class Product {
  constructor(id, title, imageUrl, price, description) { 
    this.id = id;
    this.title = title;
    (this.imageUrl = imageUrl),
      (this.price = price),
      (this.description = description);
  }

  save() {
    if (this.id) {
      fs.readFile(p, (err, fileContent) => {
        let products = [];
        if (!err && fileContent.length > 0) {
          products = JSON.parse(fileContent);
        }
        const existingProductIndex = products.findIndex(
          (p) => (p.id = this.id)
        );
        const updatedProducts = [...products];
        updatedProducts[existingProductIndex] = this;
        fs.writeFile(p, JSON.stringify(updatedProducts), (err) => {
          console.log(err);
        });
      });
    } else {
      // products.push(this)
      fs.readFile(p, (err, fileContent) => {
        let products = [];
        if (!err && fileContent.length > 0) {
          products = JSON.parse(fileContent);
        }
        console.log(products.length);

        const latest_id = products.length ? products[products.length -1 ]: 1
        this.id = latest_id
        
        products.push(this);
        //iif no arrow function, this doesnt refer to the class
        fs.writeFile(p, JSON.stringify(products), (err) => {
          console.log(err);
        }); //converts JavaScript objects into strings.
      });
    }
  }

  static deletebyId(id){
    if(id){

      fs.readFile(p, (err, fileContent) => {
        let products = [];
        if (!err && fileContent.length > 0) {
          products = JSON.parse(fileContent);
        }
        const updatedProducts = products.filter((e)=>e.id!=id);
     
        fs.writeFile(p, JSON.stringify(updatedProducts), (err) => {
          console.log(err);
        });
      });
    }

    }

  

  static fetchAll(cb) {
    //esle haina return garne
    //passing a function as an argument to another function
    //it holds data

    //asynchronous and thus registers a callback function that will be called once the file has been read

    fs.readFile(p, (err, fileContent) => {
      //yesle ho : callabck
      if (err) {
        console, log(err);
        return [];
      } else {
        // console.log("from fetch", fileContent);
        // const pp=JSON.parse(fileContent)
        // return pp
        try {
          cb(JSON.parse(fileContent));
        } catch (err) {
          console.log(err);
        }
      }
    });
  }

  static findById(id, cb) {
    fs.readFile(p, (err, fileContent) => {
      const products = JSON.parse(fileContent);
      const product = products.find((p) => p.id == id);
      console.log("PRODUCT", product);
      cb(product);
    });
  }
};
