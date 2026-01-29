const http = require ('http')
const userForm = require ('./userForm')
const userSubmit = require('./userDataSubmit');


http.createServer((req, res)=>{
     res.writeHead(200,{"content-type":"text/html"})

     if(req.url == '/'){

          userForm(req,res);
     }
     else if(req.url == '/submit'){
          userSubmit(req,res)
     }
     res.end()
}).listen(3000);