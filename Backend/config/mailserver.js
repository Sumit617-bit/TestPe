const nodemailer = require("nodemailer");
require("dotenv").config();
const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
  port: 587,
  secure: false, // Use `true` for port 465, `false` for all other ports
  auth: {
    user: process.env.sender_mail,
    pass:process.env.password,
  },
});



// async..await is not allowed in global scope, must use a wrapper
exports.mailserver=async(recever_mail)=>{
    try{
   // send mail with defined transport object
    const info = await transporter.sendMail({
    from: '"Maddison Foo Koch 👻" <maddison53@ethereal.email>', // sender address
    to: recever_mail, // list of receivers
    subject: "Hello ✔", // Subject line
    text: "Hello world?", // plain text body
    html: "<b>Hello world?</b>", // html body
  });

    }catch(err){
        console.log("something is issue while sending the mail")
    }
}
