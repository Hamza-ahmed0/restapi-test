require('dotenv').config()
const Price = require('./models/Price')  //model
const dbconnection = require('./config/db')
const { default: axios } = require('axios')
const { response } = require('express')
const { default: mongoose } = require('mongoose')

//built database connection
dbconnection()



async function fecthAllprodcuts() {
    try {
        const api_url = process.env.BASE_API_URL
        const product = await axios.get(`${api_url}`)
        return product.data
    } catch (error) {
        console.log('no products')
        return []
    }
}


async function seedPriceValue() {
    const products = await fecthAllprodcuts()


    try {

        for (let product of products) {
            const { id, price } = product
            if (id && price !== undefined) {
                await Price.findOneAndUpdate(
                    { id: id },
                    {
                        id: id,
                        value: price,
                        current_code: 'USD'
                    },
                    {
                        upsert: true,
                        new: true
                    }
                )
            }

        }
    console.log('data saved succesfully')

    } catch (error) {
        console.log('something problem to save data')

    }


    mongoose.disconnect()
}


seedPriceValue()