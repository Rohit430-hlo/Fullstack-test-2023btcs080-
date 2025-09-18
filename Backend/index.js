const express = require('express')
require('dotenv').config()
const cors = require('cors')

const app = express()
app.use(express.json())
app.use(cors())

const router = require('./router/routes')
app.use('/' , router)

const dbConnect = require('./config/dbConnect')
dbConnect()

const PORT = process.env.PORT

app.listen(PORT , ()=>{
    console.log("App is Running")
})