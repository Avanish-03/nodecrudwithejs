const express = require("express");
const bodyParser = require("body-parser");
const connectDB = require("./config/db");
const userRouter = require("./routes/userRoutes");

const app = express();
connectDB();

app.use(bodyParser.urlencoded({extended:true}));
app.set("view engine", "ejs");


app.use("/", userRouter);


app.listen(8000, () => console.log(`Server is runnig on http://localhoast:8000/ `));



// http://localhost:3000/