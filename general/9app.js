routes= require('./routes.js')

http=require('http')

const server= http.createServer(routes)
 

const test = routes.justprint("mahima calling u from app.js")
server.listen(3001);