
const mongoose = require('mongoose')

const ordersSchema = new mongoose.Schema({

    productname: {
        type: String,
        required: true
    },
    price: {
        type: String,
        required: true
    }
})


module.exports = mongoose.model('orders',ordersSchema);
