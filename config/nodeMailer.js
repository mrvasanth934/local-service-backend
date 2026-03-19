const nodeMailer = require("nodemailer")

console.log(process.env.EMAIL);
console.log(process.env.EMAIL_PASSWORD);
const transporter = nodeMailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD
    }
})

module.exports = transporter