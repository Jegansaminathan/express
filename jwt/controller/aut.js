const bcrypt = require("bcrypt")
const jwt=require("jsonwebtoken")
const rm = require("../model/regm")

let reg=async(req,res)=>{
    try{
        let data=await rm.findById(req.body._id)
        if(data){
            res.json({"msg":"user id already exist"})
        }
        else{
            let haspass=await bcrypt.hash(req.body.pass,10)
            let chpas=new rm({...req.body,"pass":haspass})
            await chpas.save()
            res.json({"msg":"sucessfull user id is created"})
        }
    }
    catch{
        res.json({"msg":"error in register"})
    }
}
let login=async(req,res)=>{
    try{
        let obj=await rm.findById(req.body._id)
        if(obj){
            let checkpass= await bcrypt.compare(req.body.pass,obj.pass)
            if(checkpass){
                res.json({"token":jwt.sign({"_id":obj._id},"abab"),"name":obj.name})
            }
            else{
                res.json({"msg":"check the pass"})
            }
        }
        else{
            res.json({"msg":"check the id or register"})
        }
    }
    catch{
        res.json({"msg":"error in login"})
    }
}
let getdata=async(req,res)=>{
    try{
        let data=await rm.find({},{"pass":0})
        res.json(data)
    }
    catch{
        res.json({"msg":"error in finding"})
    }
}
let islogin=(req,res,next)=>{
    try{
        jwt.verify(req.params.token,"abab")
        next()
    }
    catch{
        res.json({"msg":"provid valid token"})
    }
}
module.exports={reg,login,islogin,getdata}