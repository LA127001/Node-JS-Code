
import mongoose from 'mongoose';

async function dbConnection() {
 await mongoose.connect("mongodb://127.0.0.1:27017/school");

     const schema = mongoose.Schema({
          name: String,
          email: String,
          age: Number
     })

     const studentModels = mongoose.model("students", schema);
     const result = await studentModels.find();
     console.log(result);
}
dbConnection()

