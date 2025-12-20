const mongoose= require("mongoose")
async function dbConnect(){
await mongoose.connect("mongodb+srv://apekshyadhakal06_db_user:nodejs@cluster0.gugwgc8.mongodb.net/?appName=Cluster0")
}
console.log("DB connected succesfully !!!")
module.exports= dbConnect 