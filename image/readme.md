![alt text](./image/image.png)

## Js on server
Executes Javascript code in the server side
running scripts server side to produce dynamic web page content before the page is sent to the user's web browser.
Not only server - js runtime, utlitty scripts, build tools
- write the server yourself and listen to request
- handle validiations
- handle routing
- handle database queries
- return responses
# alternatives
- python
- php
- asp
  
## Node.js

-REPL read eval print loop
- node

Javascript Basics
# methods for server creation
```
// creating a server
// const http = require ('./http.js')

const http = require ('http')

function rqListner(req,res){   

}
//run for every request

http.createServer(rqListner) 

http.createServer(function(req,res){

})

const server = http.createServer((req,res)=>{
    console.log(req)

})

server.listen(3000); //keep listening : ongoing loopign process

```


## lifecycle
![alt text](image-1.png)

![alt text](image-2.png)