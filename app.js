
const express = require('express') //CJS
const dbConnect= require("./database/connection.js")
const user = require('./Models/userModel.js')
const product = require('./Models/product.js')
const app = express()
const bcrypt= require("bcrypt")
const blog = require('./Models/product.js')

dbConnect()
app.use(express.json())

app.get("/",function(req,res){ // req and res are not compulsory to use can keep any name
    res.json({
        name:"home page"
})
})

app.get("/ab",function(req,res){ 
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
app.post("/register",async function(req,res){
    const name= req.body.name
    const email= req.body.email
    const password= req.body.password
    //const{name,email,password}=req.body
    console.log(name,email,password)
    await user.create({
        name:name,
        email:email,
        password:bcrypt.hashSync(password,10)//10 is salt here that means how many times you want to hash

    })
    res.json({
        message: "user registered successfully"
    })
})
app.post("/registerblog",async function(req,res){
    const Title= req.body.title
    const Subtitle= req.body.subtitle
    const Description= req.body.description
    console.log(Title,Subtitle,Description)
    await product.create({
        Title,
        Subtitle,
        Description

    })
    res.json({
        message: "Blog registered successfully"
    })
})
app.delete("/delete/:id",async function(req,res){
    const id= req.params.id
    await blog.findByIdAndDelete(id)
    res.json({
        message: "Blog deleted successfully!!"
})
})
app.delete("/delete/:id",async function(req,res){
    const id=  req.params.id   
    await user.findByIdAndDelete(id)
    res.json({
        message:"user deleted successfully"
    })
})
app.delete("/delete",async function(req,res){
    const id= req.body.id
    await user.findByIdAndDelete(id)

    res.json({
        message:"user deleted successfully"
    })
})
app.listen(3000,function(){
    console.log("Server has started at port 3000")
})
//mongodb+srv://apekshyadhakal06_db_user:<db_password>@cluster0.gugwgc8.mongodb.net/?appName=Cluster0
//create and delte for blog 