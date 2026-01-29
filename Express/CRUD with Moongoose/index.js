import mongoose from "mongoose";
import express from "express";
import studentModel from "./model/studentModel.js";

const app = express();
 await mongoose.connect("mongodb://127.0.0.1:27017/school").then(()=>{
     console.log("___Connected___")
 })
app.use(express.json())

app.get('/', async (req, res)=>{
     const studentData = await studentModel.find()
     res.send({studentData})
})

app.post('/save', async(req,res)=>{
     console.log(req.body)
     const {name,age, email} = req.body;
     if(!req.body || !name || !email || !age){
         return res.send({
               message:"Data not stored",
               success:false,
               storedInfo:null
          })
     }
     const studentData = await studentModel.create(req.body)
     res.send({
          message:"Data stored",
          success:true,
          storedInfo:studentData
     })
})


app.put('/update/:id' ,async (req, res) =>{
     const id = req.params.id;
     console.log(req.body,id);
     const studentData = await studentModel.findByIdAndUpdate(id,{
          ...req.body
     })
     res.send({
          message:"Data Updated",
          success:true,
          info:studentData
     })
})

app.delete ('/delete/:id',async (req,res)=>{
     const id = req.params.id;

     const studentData = await studentModel.findByIdAndDelete(id)
     res.send({
          message:"Data Deleted",
          success:true,
          info:studentData
     })
})
app.listen(3000)