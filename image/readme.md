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

# Event Loop
![alt text](image-3.png)
![alt text](image-4.png)

Official Node.js Docs: https://nodejs.org/en/docs/guides/

Full Node.js Reference (for all core modules): https://nodejs.org/dist/latest/docs/api/

More about the Node.js Event Loop: https://nodejs.org/en/docs/guides/event-loop-timers-and-nexttick/

Blocking and Non-Blocking Code: https://nodejs.org/en/docs/guides/dont-block-the-event-loop/


Attached, you find the source code for this section.

When using my source code, make sure to run npm install in the extracted folder!

Useful resources:

More on debugging Node.js: https://nodejs.org/en/docs/guides/debugging-getting-started/

Debugging Node in Visual Studio Code: https://code.visualstudio.com/docs/nodejs/nodejs-debugging

```c
const express = require('express')

const app = express()

//middlewares
app.use((req,res,next)=>{
    console.log("here at app")
    next() //next middleware cha bhane pathaidincha

})


app.use((req,res,next)=>{
    console.log("here at app2")
    res.send('mahima dhakal')
})


app.listen(3000)

```

# kill port
```bash
lsof -i :3000
kill -9 <PID>
```

 https://pugjs.org/api/getting-started.html


Pug Docs: https://pugjs.org/api/getting-started.html

Handlebars Docs: https://handlebarsjs.com/

EJS Docs: http://ejs.co/#docs