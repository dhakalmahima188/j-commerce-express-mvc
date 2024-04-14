//multithreading

const http = require ('http')


const server = http.createServer((req,res)=>{
    console.log(req.url, req.method, req.headers)
    // process.exiit()
    res.setHeader('Content-Type','text/html');
    res.write('<html>')
    res.write('<h1>its gonna be okay,sure</h1>')
    res.write('</html>')
    res.end()

})
 
server.listen(3000); //keep listening : ongoing loopign process

// only one thread