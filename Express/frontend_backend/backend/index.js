import express from "express";
import cors from "cors";

const app = express();
app.use(cors())
app.get('/',(req,res)=>{
     res.send({
          name:"Local",
          age:21,
          email:"local@test.com"
     })
})

app.listen(3300)