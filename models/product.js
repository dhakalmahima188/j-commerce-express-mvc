const fs=require('fs')
const path=require('path')

rootDir=path.dirname(require.main.filename)
const p =path.join(rootDir,'data','products.json')
console.log(p)

const products=[] 

module.exports=class Product {
    constructor(t){
        this.title=t
    }
    save(){
       // products.push(this)  
       fs.readFile(p, (err,fileContent)=>{
        let products =[]  
        if(!err && fileContent.length>0){
            products=JSON.parse(fileContent) 
        }
        products.push(this) //iif no arrow function, this doesnt refer to the class
        fs.writeFile(p,JSON.stringify(products),(err)=>{
            console.log(err)
        }) //converts JavaScript objects into strings.
       })  


    }
    static fetchAll(){
        fs.readFile(p,(err,fileContent)=>{
            if(err){
                return []
            }
            else{
                const pp=JSON.parse(fileContent)
                return pp
            }
        })
        return products
    } 
}