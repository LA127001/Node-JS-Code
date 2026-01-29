const http = require('http');

http.createServer((res, req)=>{
   req.write("<h1> Hello this is demo </h1>")
   req.end("Hello World!");
}).listen(1271);