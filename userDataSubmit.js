const queryString = require('querystring')
const userSubmitData = (req,res)=>{
     let dataBody = [];
     req.on('data',(chunk) =>{
          dataBody.push(chunk)
     });

     req.on('end',()=>{
          let rawData = Buffer.concat(dataBody).toString();
          let readData = queryString.parse(rawData);
          let dataString = "My name is " + readData.name + "  " + readData.email
          console.log(dataString)
     })
   res.write(`<h1>Your response is submitted</h1>`)
}

module.exports = userSubmitData;