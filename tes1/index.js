let exp=require("express")
let mongoose=require("mongoose")
let psh=new mongoose.Schema({
    "_id":Number,
    "name":String,
    "cat":String,
    "price":Number
})
let pm=mongoose.model("prod",psh)
mongoose.connect("mongodb://localhost/27017/express").then(()=>{
    console.log("ok")
}).catch(()=>{
    console.log("failed")
})
let app=exp()
app.use(exp.json())
app.post("/reg",(req,res)=>{
    let data=new pm(req.body)
    data
    
})
app.listen(5000)
