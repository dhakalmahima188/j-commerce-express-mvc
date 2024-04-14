const fetchData= (callback)=>{
    setTimeout(() => {
        callback("Done!!")
        console.log("Hello from fetch")
        
    }, 1000);
}
//nested async

setTimeout(()=>{
    console.log("Alone settimeout")
    fetchData(text=>{
        console.log(text)
    })
},2000)

console.log("Hey")
console.log("HI")

//promise
const fetchData2= ()=>{
    const promise = new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve("Done2!!")
            console.log("Hello from fetch2")
            
        }, 500);

    })
    return promise
   
}

setTimeout(()=>{
    console.log("Timer is done !")
    fetchData2().then(text=>{
        console.log(text)
        return fetchData2()
    }).then(text=>{
        console.log(text)})

},3000)

console.log(fetchData2())

name='mahima'
console.log(`my name is ${name}, yay`)
console.log("my name is ${name}, yay")
