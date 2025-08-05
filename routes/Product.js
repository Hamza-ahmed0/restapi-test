const express = require('express')
const routes = express.Router()
const Price = require('../models/Price')
const axios = require('axios')

require('dotenv').config()


//get product title and id 
const fecthProduct = async (id) => {
    try {
        const api_url = process.env.BASE_API_URL
        const response = await axios.get(`${api_url}/${id}`)
        const product = response.data

        return {
            id: product.id,
            title: product.title
        }

    } catch (error) {
        console.log("donot fetch product", error)
    }
}

//get route
routes.get('/products/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id)

        const product = await fecthProduct(id)
        if (!product) {
            return res.status(404).json({ message: `${id} product not found` })
        }


        //fecth price from mongo db
        const price = await Price.findOne({ id })

        if (!price) {
            return res.status(404).json({ message: `${id} product not found` })
        }


        res.status(200).json({
            id: product.id,
            title: product.title,
            current_price: {
                value: price.value,
                currency_code: price.currency_code
            }
        })

    } catch (error) {

        return res.status(500).json({ message: `something went wrong ${error}` })

    }
})



//update price 

routes.put('/products/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const { value, currency_code } = req.body

        console.log(value, currency_code)
        if (value === undefined) {
            return res.status(400).json({ message: 'Price value is required' });
        }


        const priceupdate = await Price.findOneAndUpdate(
            { id },
            {
                value: value,
                currency_code: currency_code
            },
            { new: true }

        )

        res.status(200).json({
            message: 'Price update succefully',
            priceupdate
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Something problecm in update price', error })

    }
})

module.exports = routes