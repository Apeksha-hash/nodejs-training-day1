const mongoose= require("mongoose")
const schema=mongoose.Schema
const userSchema=new schema ({
    name: String,
    email: String,
    password: String
})//new schema is the class
const user=mongoose.model("users",userSchema)//users is the collection name
module.exports=user

