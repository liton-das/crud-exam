const express = require('express')
const dbConnect = require('./src/config/dbConnect')
const { router } = require('./src/routes/routes')
require('dotenv').config()
const app = express()
const PORT = process.env.PORT || 4000
app.use(express.json())

app.use(router)

app.listen(PORT,(e)=>{
    dbConnect()
    if(e){
        console.log(e)
    }
    console.log(`db connected successfully${PORT}`)
})