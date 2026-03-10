const express = require("express");// common js
require('dotenv').config() // or import 'dotenv/config'
// import express from "express" //module js
const app = express();
const port = 4000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.get("/twitter",(req,res)=>{
    res.send("yashchaudhari")

})
app.get('/login',(req,res)=>{
    res.send('<h1>yash chaudhari2.0</h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});

//due to hot reloading sab ka sab code process ho ke computer mai ja chuka hai 
//dubara uss modified code ko process karke computer mai bhejne ke liye you need to restart the program
//nodemon
