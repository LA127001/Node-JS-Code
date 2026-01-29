const http = require('http')

const userData = [{
     name: "Ram",
     age: 21,
     email: "ram@gmail.com"
},
{
     name: "Sham",
     age: 32,
     email: "sham1@gmail.com"
},
{
     name: "Krishna",
     age: 23,
     email: "krishna123@gmail.com"
},
]
const server = http.createServer((req, res) => {
   res.setHeader("Content-type", 'application/json');
   res.write(JSON.stringify(userData));
   res.end();
})
server.listen(5533);

