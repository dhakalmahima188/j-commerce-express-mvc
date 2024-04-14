//multithreading

const http = require ('http')
const fs= require('fs')


const server = http.createServer((req,res)=>{
    const url = req.url;
    const method=req.method
    if (url==='/'){
       
    res.write('<html>')
    res.write('<h1>homepage</h1>')
    res.write('<form action="/message" method="post"><input type="text" name="message"></input><button type="submit">send</button></form>')
    res.write('</html>')
    return res.end() //tala ko content block garcha    

    }

    if (url==='/message' && method === 'POST'){
        //file create hune ber samma code bock gardincha sync bhako bhayera
        fs.writeFileSync('./file/msg.text','Hey mahima') //yo last ma run huncha : not sequentially : end ma bhako bhayera
        fs.statusCode = 302 //rediraction
        res.setHeader('Location','/')

    }
    // yo aru url ma j hit bhayeni display huncha
    console.log(req.url)
    // process.exiit()
    res.setHeader('Content-Type','text/html');
    res.write('<html>')
    res.write('<h1>its gonna be okay,sure</h1>')
    res.write('</html>')
    res.end()

})
 
server.listen(3000); //keep listening : ongoing loopign process

// only one thread