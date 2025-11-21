let mongoose=require("mongoose")
let rshc=new mongoose.Schema({
    "_id":String,
    "name":String,
    "phno":Number,
    "pass":String
})
let rm=mongoose.model("register",rshc)
module.exports=rm