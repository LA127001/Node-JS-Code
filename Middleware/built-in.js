import express from 'express';
import path from 'path';

const app = express();
app.use(express.urlencoded({extended:false})) //built in middleware
app.use(express.static('public'))
app.use(express.json())

app.get('/', (req, res) => {
     const filePath = path.resolve('view/home.html')
     res.sendFile(filePath)
})


app.get('/login', (req, res) => {
     res.send(`
          
          <h1>Login page<h1/>
      <form action="/submit" method="post">
          <input type="text" placeholder="Enter email" name='email'> <br>
          <input type="password" placeholder="Enter the password" name='password'><br>
          <button type="submit">Submit</button>
     </form>
            
          `)
})

app.post('/submit', (req, res) => {

     console.log("Details are: ",req.body)
     res.send('<h1>Submit Page<h1/>')
})


app.post('/api/submit', (req,res) =>{
     console.log("Json data: ", req.body)
     res.json({success:true})
})
app.listen(3000);