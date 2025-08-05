const express = require('express')
const http = require('http')
const cors = require('cors')
const dbConnection = require('./config/db')
const productsroute = require('./routes/Product')

const app =  express()
dbConnection()


app.use(cors())

//body parser
app.use(express.json())
app.use(express.urlencoded({extended: true}))



app.use('/api', productsroute )

app.listen(8000, ()=> console.log('server is running'))


