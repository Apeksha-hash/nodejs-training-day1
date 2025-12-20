
const express = require('express') //CJS
const dbConnect= require("./database/connection.js")
const user = require('./Models/userModel.js')
const product = require('./Models/product.js')
const app = express()

dbConnect()

app.get("/",function(req,res){ // req and res are not compulsory to use can keep any name
    res.json({
        name:"home page"
})
})

app.get("/ab",function(req,res){ // req and res are not compulsory to use can keep any name
    res.json({
        age:"12 years"
    })
})
app.get("/fetch-users",async function(req,res){
        //response ma user data table ma vako user data sent garnu parryo
    const data= await user.find()
    res.json({
        data
    })
})
app.get("/fetch-product",async function(req,res){
        //response ma user data table ma vako user data sent garnu parryo
    const data= await product.find()
    res.json({
        data
    })
})
app.listen(3000,function(){
    console.log("Server has started at port 3000")
})
//mongodb+srv://apekshyadhakal06_db_user:<db_password>@cluster0.gugwgc8.mongodb.net/?appName=Cluster0