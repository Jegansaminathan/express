let express=require("express")
let app=express()
const nodemailer=require("nodemailer")

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure:true, // true for 465, false for other ports
  auth: {
    user: "jjegan663@gmail.com",
    pass: "bkoycdtcqtohzdhc",
  },
});

// Wrap in an async IIFE so we can use await.
app.get("/",async (req,res) => {
  const info = await transporter.sendMail({
    from: '"jegan" <jjegan663@gmail.com>',
    to: "monishmm15@gmail.com",
    subject: "hiii",
    text: "check your mail", // plain‑text body
    html: "<h1>i have send the mail</h1>", // HTML body
  });
  res.json(info)
});
app.listen(5000)