let express=require("express")
let mongoose=require("mongoose")
const rt = require("./routes/rout")
mongoose.connect("mongodb://localhost:27017/expressdemo").then(()=>{
    console.log("db ok")
}).catch(()=>{
    console.log("db failed")
})
let app=express()
app.use(express.json())
app.use("/",rt)
app.listen(5000)