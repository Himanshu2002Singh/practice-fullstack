const cors = require('cors');
const express = require('express');
const  db = require('./Config/db.config') 
// import user routes 
const userroutes = require('./Routes/user.routes')


const app = express();

app.use(express.json());
app.use(cors());

app.use('/api',userroutes)
// localhost:8000/api/register 
// localhost:8000/api/login

db.sync({force:false})
  try{
    console.log('databse syn succfull')
  }
catch(error){
    console.log('error')
}
app.listen(8000,()=>
    console.log("server running a port number 8000")
)




