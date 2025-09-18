const express = require('express');  
const app = express();

const BookRoute = require("./routes/BookRoute")

require("dotenv").config();

app.use("/books",BookRoute)

app.listen(8000,(err)=>{
    console.log("App is running on http://localhost:8000/")
});