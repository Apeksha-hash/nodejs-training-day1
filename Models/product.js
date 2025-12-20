const mongoose= require("mongoose")
const schema=mongoose.Schema
const productSchema=new schema ({
    Blog: String,
    Title: String,
    Subtitle: String,
    Description: String
})//new schema is the class
const product=mongoose.model("product",productSchema)//users is the collection name
module.exports=product 

