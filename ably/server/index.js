const http = require ("http")
const {WebSocketServer} = require ("ws")
const url = require ("url")
const uuid = require ("uuid")


const server = http.createServer ((req, res) => {
    res.end ("I am connected")
})


const wss = new WebSocketServer({server})
const connections = { }
const users={ }

const broadcast=()=>{
    Object.keys(connections).forEach(uuid=>{
        const connection = connections[uuid]
        const message = JSON.stringify(users)
        connection.send(message)
    })
}

const handleMessage=((bytes,uuid)=>{
    // console.log(bytes)
    const message= JSON.stringify(JSON.parse(bytes.toString()))
 
    const user = users[uuid]
    user.state=message

    broadcast()
    //user.state.x=message.x 
    //user.statey=message.y
    //user.state=message

    console.log(`${user.username} updated the state: ${message}`)

})

const handleClose = ((uuid)=>{
    delete connections[uuid]
    delete users[uuid]
    broadcast()
    console.log(users[uuid], ' disconnected')

})

wss.on("connection",(connection,request,err) => {
    //ws://localhost:8000?name=mahima
    try{
    const { username } = url.parse(request.url,true).query
    const useruuid =  uuid.v4()
    // console.log(useruuid,username)
    connections[uuid]=connection  
  

    users[uuid]={
        username ,
        state:{}
    }

    connection.on('message',message=>handleMessage(message,uuid))   
    connection.on('close',close=>handleClose(uuid))

    // console.log(connections)
}
    catch(err){
        console.log(err)
    }
    
})


server.listen (4000, () => {
    console.log ("Server is running on port 4000")
})