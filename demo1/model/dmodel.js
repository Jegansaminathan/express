let mongoose=require("mongoose")
let rsch= new mongoose.Schema({
    "_id":String,
    "name":String,
    "phno":Number,
    "pass":String
})
let rm=mongoose.model("demoreg",rsch)
let dpsch=new mongoose.Schema({
    "_id":String,
    "prod":String,
    "no":Number,
    "price":Number,
    "catog":String,
    "discount":Number
})
let dpm=mongoose.model("demoprd",dpsch)
module.exports={rm,dpm}
