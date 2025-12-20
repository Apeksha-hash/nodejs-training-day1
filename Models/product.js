const mongoose= require("mongoose")
const schema=mongoose.Schema
const blogSchema=new schema ({
    Title: String,
    Subtitle: String,
    Description: String
})//new schema is the class
const blog=mongoose.model("blog",blogSchema)
module.exports=blog

