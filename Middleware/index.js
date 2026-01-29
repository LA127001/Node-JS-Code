import express from 'express';
import path from 'path';


const app = express();
// const path = path();

// let middlewares = (req,res,next) =>{
//      console.log("user is accessing" + req.url + " page");
//      next();
// }

// app.use(middlewares)

const ageCheck = (req, res, next) => {
     if (!req.query.age || req.query.age < 18) {
          res.send("Alert! you not access this page")
     }
     else {
          next();
     }
}

const ipCheck = (req, res, next) => {
     const ip = req.socket.remoteAddress

     if (ip.includes('192.168.56.1')) {
          res.send("Alert! you not access this page")
     }
     else {
          next();
     }
}
// app.use(ageCheck)
app.use(ipCheck)

app.get("/", (req, res) => {
     res.send("Home page")
})

app.get("/about", (req, res) => {
     res.send("about page")
})
app.get("/contact", (req, res) => {
     res.send("contact page")
})
app.get("/products", (req, res) => {
     res.send("products page")
})

app.listen(3000)