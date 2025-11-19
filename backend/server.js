const express  = require('express')
const route = express.Router()
const cors = require('cors')
const app = express()

app.get('/',(req,res)=>{
    res.send('hellow')
})

const PORT = 3001;

app.listen(PORT,()=> console.log(`server successfully run on port number ${PORT} `))