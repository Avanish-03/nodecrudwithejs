const mongoose = require("mongoose");

const connectDB = async () =>{
    try{
        await mongoose.connect("mongodb://0.0.0.0:27017/db1");
        console.log("MongoDb Connected");
    }catch(err){
        console.log(err);
    }

}

module.exports = connectDB;