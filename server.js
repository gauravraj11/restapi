const express = require('express');

const mongoose = require('mongoose');

const Orders = require('./models/orders')

const url = "mongodb+srv://gauravraj007:gaurav007@cluster0.0b8bawf.mongodb.net/crud?retryWrites=true&w=majority&appName=Cluster0"

const server = express();

// Mongo DB Connection
mongoose.connect(url);
const con = mongoose.connection;
con.on('open', ()=>{
    console.log(" Database crud is now connected.......");
    
})

// middlewares
server.use(express.json());


server.get('/', async(req, res) => {

    try {
            
               const productdetails = await Orders.find();
               res.json(productdetails);

    } catch (error) {
          console.log(error);
          
    }

})


server.post('/', async(req, res) => {

    try {
            
           console.log(req.body);
               

    } catch (error) {
          console.log(error);
          
    }

})

server.listen(9000, () => {
    console.log(`http://localhost:9000`);

})