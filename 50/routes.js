//multithreading

const fs = require("fs");

const requesthandler = (req, res) => {
  const url = req.url;
  const method = req.method;
  if (url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<h1>homepage</h1>");
    res.write(
      '<form action="/message" method="post"><input type="text" name="message"></input><button type="submit">send</button></form>'
    );
    res.write("</html>");
    return res.end(); //tala ko content block garcha
  } else if (url === "/message" && method === "POST") {
    const body = [];
    req.on("data", (chunk) => {
      //bind event listeners to req object and allow to response ie http.IncommingMessage
      console.log(chunk);
      body.push(chunk);
    });
    return req.on("end", () => {  //eventlistener
      //afer msg is received
      const bodyParser = Buffer.concat(body).toString();
      console.log(bodyParser);
      const msg = bodyParser.split("=")[1];
      fs.writeFile("./file/message.txt", msg, (err) => {
        res.statusCode = 302;
        // res.setHeader("Location", "/");
        return res.end();
      });
      res.write("<h1>"+msg+"FOCUS on LOCUS2</h1>"); //yo rn bhayesi tala ko hudena
    });
  } 
    res.setHeader("Content-Type", "text/html");
    res.write("<h1>FOCUS on LOCUS</h1>"); 
    res.end(); 
};


const justprint=(x)=>{
    console.log(x)
}
// only one thread
// module.export=requesthandler

module.exports={ handler :requesthandler,justprint : justprint}
