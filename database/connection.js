const mongoose= require("mongoose")
async function dbConnect(){
await mongoose.connect(process.env.connection_string)
}
console.log("DB connected succesfully !!!")
module.exports= dbConnect 