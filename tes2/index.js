let exp=require("express")
let mongoose=require("mongoose")
let rsh=new mongoose.Schema({
    "_id":String,
    "name":String,
    "city":String,
    "pass":String
})
let rm=mongoose.model("regs",rsh)
mongoose.connect("mongodb://localhost:27017/express").then(()=>{
    console.log("ok")
}).catch(()=>{
    console.log("failed")
})
let app=exp()
app.use(exp.json())
app.post("/reg",(req,res)=>{
    rm.findById(req.body._id).then((data)=>{
        if(data){
        res.json({"msg":"email already exist"})
        }
        else{
        let obj=new rm(req.body)
        obj.save().then(()=>{
            res.json({"msg":"data saved sucess"})
        }).catch(()=>{
            res.json({"msg":"error in storing"})
        })
    } 
    }).catch(()=>{
        res.json({"msg":"error in finding data"})
    })  
})
app.post("/login",async(req,res)=>{
    try{
        let obj=await rm.findById(req.body._id)
        if(obj){
            if(obj.pass===req.body.pass){
                res.json({"msg":"login"})
            }
            else{
                res.json({"msg":"chek pass"})
            }
        }
        else{
            res.json({"msg":"check mail"})
        }
    }
    catch{
        res.json({"msg":"error in login"})
    }
})
app.listen(5000)
