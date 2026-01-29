const fs = require('fs');

//? fs.readFile("lectures/dummy.txt", "utf-8", (err, data)=>{   this is Asynchronous method & you use any api, promises, asyn/await, setTimeout
//      if(err){
//           return false
//      }
//      console.log(data);
// })

const data = fs.readFileSync("lectures/dummy.txt", "utf-8"); //! this is Synchronous method & JS by default Synchronous
console.log(data);

console.log("End task")