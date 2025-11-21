let express=require("express")
let multer=require("multer")
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './image')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix+"."+file.mimetype.split("/")[1])
  }
})
const upload = multer({ storage: storage })
let app=express()
app.use(express.urlencoded({extended:true}))
app.use("/file",express.static("./image"))
app.post("/add",upload.single("img"),(req,res)=>{
    console.log(req.file)
    res.send("ok")
})
app.listen(5005)