//multithreading

const http = require ('http')
const fs= require('fs')


const server = http.createServer((req,res)=>{
    const url = req.url;
    const method=req.method
    if (url==='/'){
    res.setHeader('Content-Type', 'text/html');       
    res.write('<html>')
    res.write('<h1>homepage</h1>')
    res.write('<form action="/message" method="post"><input type="text" name="message"></input><button type="submit">send</button></form>')
    res.write('</html>')
    return res.end() //tala ko content block garcha    

    }

    else if (url==='/message' && method === 'POST'){
        const body=[]
        req.on('data',(chunk)=>{ //bind event listeners to req object and allow to response ie http.IncommingMessage
            console.log(chunk)
            body.push(chunk)

        })
        req.on('end',()=>{ //afer msg is received
            const bodyParser = Buffer.concat(body).toString()
            console.log(bodyParser)
            const msg=bodyParser.split("=")[1]
           

            console.log(msg)
       
            res.setHeader('Content-Type', 'text/html');
            res.write('<html>')
            res.write('<h1>Message received: '+msg+'</h1>')
            res.write('</html>') //listen gardai garda nai lekhne
             res.end()
        })
       
      

    }
    else{
   
    res.setHeader('Content-Type','text/html');
    res.write('<html>')
    res.write('<h1>its gonna be okay,sure'+'msg'+'</h1>')
    res.write('</html>')
    res.end() }

})
 
server.listen(3000); //keep listening : ongoing loopign process

// only one thread