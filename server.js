const app = require('./src/app.js')
const connectDb = require('./src/db/db')

connectDb()

app.listen(3000 , ()=>{
console.log("server is running on port 3000")
})


// const express = require("express");
// const connectDb = require("./src/db/db");

// const app = express();

// connectDb();

// app.listen(3000, () => {
//   console.log("server is running on port 3000");
// });