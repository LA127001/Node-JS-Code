const http = require("http")

const number = 23
const server = http.createServer((res, req)=>{
   req.setHeader("Content-Type", "text/html")
   req.write(`
     <html>
     <head>
     <title> This is demo server </title>
     </head>
     <body>
     <h1> `+number+` </h1>
     <h2> `+new Date()+` </h2>
     </body> 
     </html>
     `)
   req.end()
   process.exit()
})

server.listen(3000);