// import express from 'express'
import { MongoClient } from 'mongodb';

const url = "mongodb+srv://foldermega3_db_user:foldermega%40123@cluster0.c9hnnix.mongodb.net/?appName=Cluster0"

const database = "school";
const collection ="student";
const client = new MongoClient(url);
client.connect().then(()=>{
     console.log("...Connect")
    
})

async function dbConnection (){
     const db = client.db(database)
     const collectionResult = db.collection(collection)
     const result = await collectionResult.find().toArray();
     console.log(result)
}

dbConnection();
// const app = express();

// app.get('/', (req, res) =>{
//      res.send("HELLO WORld")
// })

// app.listen(3300)