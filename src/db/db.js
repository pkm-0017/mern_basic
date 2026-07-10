const mongoose = require('mongoose');



async function connectDb(){
    await mongoose.connect('mongodb://localhost:27017/mern-new');


    console.log("Database connected successfully")

}

module.exports = connectDb ;


