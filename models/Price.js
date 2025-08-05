const mongoose = require('mongoose')

const price = new mongoose.Schema({
    id:{
        type: Number,
        required: true,
        unique: true
    },
    value:{
        type: Number,
        required: true
    },
    currency_code:{
        type: String,
        required: true,
        default: 'USD'
    }
}) 


module.exports = mongoose.model('price', price)