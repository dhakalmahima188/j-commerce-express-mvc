http= require('http')

const server=http.createServer((req,res)=>{
    url=req.url
    method=req.method
    console.log(url,method)
    
    if(url==='/'){
        res.write('<html>')
        res.write('<form method="POST" action="/create-user"><input type="text" name="username"></input><button type="submit">submit</button></form>')
        res.write('<h1>Hello There, Wish you a good DAY !!</h1>')
        res.write('<ul><li>Mahima</li></ul>')
        res.write('</html>')
    }
    else if ( url ==='/create-user' && method === 'POST'){
        console.log("inside inside")
        const body=[]
        req.on('data',(chunk)=>{
            body.push(chunk)
           
        })
        req.on('end',()=>{
            const bodyParser=Buffer.concat(body).toString()
            user=bodyParser.split("=")[1]
            console.log('here',user)
            res.write('hello' + user)
            res.end()
            // console.log(user)
        })
    }
    res.write('heyy')
})
server.listen(3001,()=>{
    console.log('sever running on 3001')
})