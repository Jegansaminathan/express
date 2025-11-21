let express = require("express");
const { reg, login, islogin, getdata } = require("../controller/aut");
let rt = new express.Router();
rt.post("/reg", reg);
rt.post("/login", login);
rt.get("/data/:token", islogin, getdata);
module.exports = rt;
