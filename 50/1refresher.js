// const fs=require('fs')
// fs.writeFileSync('hello.txt','Hello from Node.js')

// Path: second-app.js
const pr=(x)=> console.log(x)

name="mahima"
age1=23

function hello(name,age){
    console.log("1",'Hello '+name+' you are '+age+' years old')
}

const me = (name,age) => {
    console.log("2",'Hello '+name+' you are '+age+' years old')
}

console.log(me(name,age1))

const add= (a,b) => a+b 

console.log(add(3,4))

// globalized this
const obj={
    name:'mahima',
    age:23,
    greet : ()=>{
        console.log("hello"+this.name)
    }
}
obj.greet()

//thatswhy use function or do this
const obj2={
    name:'mahima',
    age:23,
    greet(){
        console.log("hello"+this.name)
    },
    add: function(){
        console.log("hello"+this.name+2)
    }
}
obj2.add()

arr=[1,'mahima',false]

for( let x in arr){
    console.log(arr[x])
}

for( let x of arr){
    console.log(x)
}

console.log(arr.map(x=>"hey"+x))

// const value not change cause it is refrenced only : editing thing this is pointing at
arr.push("pro")
console.log(arr)

//rest and spread operator
const carr=arr.slice()
const carr2=[...arr] //take array and pull out and save
console.log(carr,carr2)
carr2.push("heynew")
console.log(arr,carr2)


//spread operator
const t1=[arr] 
const t2=[...arr]
arr.push("naya")
//t1 changes but not t2
console.log(t1,t2)

const copobj= {...obj}
pr(copobj)


const toarray=(...args)=>{
    return args.map(x=> "x" + x    )
   
}

pr(toarray(1,2,3,4))

const sum=(...args)=>{
    return args.reduce((sum,x)=> sum+x ,0 )
   
}
pr(sum(1,2,3))

//destructuring

const objj={
    name2 :"virat",
    n2 : this.name2, //ya n2 refrence garna painna
    check(){
        return ('x'+ this.name2+this.n2)
        //return ('x'+ n2) : ya chai sidhai n2 refrence garna paidena
    }
}
pr(objj.check())

const printName =(p)=>{
    pr(p.name2)
}
printName(objj)

const printName2 =({name2,n2})=>{ //sidhai property liney
    pr(name2 + "feri"+n2)
}
printName2(objj)

const {name2,n2}=objj;
console.log(name2,n2)
// pr(name)


 