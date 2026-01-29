// const express = require ('express') // this is old (vanilla js)
import express from 'express'; // this is EcmaScript
import { sample, service } from './pages/sample.js';
import { login } from './pages/login.js';
const app = express();

app.get("/", (req, res) =>{
    res.send(`<h1>HELLO this is a first express js project</h1> <br/>
        <a href ='\login' > Go to login</a>`)
});

app.get("/about", (req, res) =>{
    res.send('<h1>this is a about page</h1>')
})
app.get("/contact", (req, res) =>{
    res.send('<h1>this is a contact page</h1>')
})
app.get("/sample", (req, res) =>{
    res.send(sample())
})
app.get("/service", (req, res) =>{
    res.send(service())
})

app.get("/login", (req, res)=>{
    res.send(login());
})
app.post("/submit", (req,res)=>{
    res.send(`<h1>Form is submit</h1> <br>  
        
        <a href ='/'> Go to home</a>`)
})
app.listen (3300);