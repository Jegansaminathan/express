let express=require("express")
let mongoose=require("mongoose")
const rt = require("./routers/autr")
mongoose.connect("mongodb://localhost:27017/express").then(()=>{
    console.log("ok")
}).catch(()=>{
    console.log("error in con")
})

let app=express()
app.use(express.json())
app.use("/",rt)
app.listen(5000)