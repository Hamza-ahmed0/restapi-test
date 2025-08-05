const mongoose = require('mongoose')
require('dotenv').config()


const dbConnection = async () =>{
     try {

        const url = process.env.DB_URL
        console.log(url)
        await mongoose.connect(url, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        
        })

        console.log('db connected')
     } catch (error) {

        console.log('some thing problem in db connection', error)
        process.exit(1)
        
     }
}

module.exports= dbConnection