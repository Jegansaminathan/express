const { rm, dpm } = require("../model/dmodel")
const bcrypt = require("bcrypt")
const { v4 } = require("uuid")
const jwt = require("jsonwebtoken")
const nodemailer = require("nodemailer")
let reg = async (req, res) => {
    try {
        let obj = await rm.findById(req.body._id)
        if (obj) {
            res.json({ "msg": "user id already exist try login" })
        }
        else {
            let hash = await bcrypt.hash(req.body.pass, 10)
            let data = new rm({ ...req.body, "pass": hash })
            await data.save()
            res.json({ "msg": "sucessfully registered" })
        }
    }
    catch {
        res.json({ "msg": "error in register" })
    }

}
let login = async (req, res) => {
    try {
        let obj = await rm.findById(req.body._id)
        if (obj) {
            let hpass = await bcrypt.compare(req.body.pass, obj.pass)
            if (hpass) {
                let atoken = jwt.sign({ "_id": obj._id }, "aabb")
                const transporter = nodemailer.createTransport({
                    host: "smtp.gmail.com",
                    port: 465,
                    secure: true, // true for 465, false for other ports
                    auth: {
                        user: "jjegan663@gmail.com",
                        pass: "uwdceyizwhvpgliz",
                    },
                });
                    await transporter.sendMail({
                        from: '"jegan" <jjegan663@gmail.com>',
                        to: "monishmm15@gmail.com",
                        subject: "your token",
                        html: `your access token is ${atoken}`, // HTML body
                    });

                res.json({ "msg": atoken })
            }
            else {
                res.json({ "msg": "check the password" })
            }
        }
        else {
            res.json({ "msg": "given id is not registered check the id" })
        }
    }
    catch {
        res.json({"msg":"error in login"})
    }
}
let acces = (req, res, next) => {
    try {
        jwt.verify(req.params.token, "aabb")
        next()
    }
    catch {
        res.json({ "msg": "invalid token" })
    }
}
let disp = async (req, res) => {
    try {
        res.json(await dpm.find())
    }
    catch {
        res.json({ "msg": "error in geting product" })
    }
}
let addp = async (req, res) => {
    try {
        let data = new dpm({ ...req.body, "_id": v4() })
        await data.save()
        res.json({ "msg": "product added sucessfully" })
    }
    catch {
        res.json({ "msg": "error in saving data" })
    }
}
let upd = async (req, res) => {
    try {
        let obj = await dpm.findByIdAndUpdate(req.body._id, req.body, { new: true })
        res.json({ "msg": "updated product",obj })
    }
    catch {
        res.json({ "msg": "error in update" })
    }
}
let del = async (req, res) => {
    try {
        await dpm.findByIdAndDelete(req.params.pid)
        res.json({ "msg": "deleted" })
    }
    catch {
        res.json({ "msg": "error in deletion" })
    }
}
module.exports={reg,login,acces,addp,disp,upd,del}