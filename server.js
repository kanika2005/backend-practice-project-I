const express = require('express');

//instance of express
const app = express();

//load config on env
require("dotenv").config();

const PORT = process.env.PORT || 3000;

//for parsing ya fir i could use bodyparser
app.use(express.json());

//import route for todo api
const todoRoute=require('./routes/todo');

//mount the versioning so that if new version realeases old users continue to use v1
app.use("/api/v1",todoRoute);

//start server
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
});

//connect db
const connectDB = require('./config/database');
connectDB();

//default route - MUST be defined before app.listen()
app.get("/",(req,res)=>{
    res.send("welcome to todo api")
});



