
const express = require('express') //CJS
const app = express()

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
app.listen(3000,function(){
    console.log("Server has started at port 3000")
})
